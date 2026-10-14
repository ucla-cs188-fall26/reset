#!/usr/bin/env python3
"""Render a narration audition or full draft; long pauses are PCM silence.

Uses OPENAI_API_KEY from the environment, never the browser or source tree.
No dependencies beyond Python's standard library. See docs/scripts/yoga-nidra-voice-draft.md.
"""
import argparse
import hashlib
import json
import os
from pathlib import Path
import sys
import urllib.error
import urllib.request
import wave

ROOT = Path(__file__).resolve().parent.parent
RATE = 24000
BYTES_PER_SECOND = RATE * 2


def assemble(cues, clips, target_seconds):
    """Keep requested cue spacing, but never cut speech to meet a timestamp."""
    audio = bytearray()
    timeline = []
    for cue, clip in zip(cues, clips):
        if not clip or len(clip) % 2:
            raise ValueError("Expected nonempty 16-bit PCM audio")
        requested = int(cue["at"] * RATE) * 2
        # Always leave at least three seconds between clips if speech overruns.
        start = max(requested, len(audio) + (3 * BYTES_PER_SECOND if audio else 0))
        audio.extend(b"\0" * (start - len(audio)))
        timeline.append({"at": start / BYTES_PER_SECOND, "text": cue["text"]})
        audio.extend(clip)
    end = max(int(target_seconds * BYTES_PER_SECOND), len(audio) + 10 * BYTES_PER_SECOND)
    audio.extend(b"\0" * (end - len(audio)))
    return audio, timeline


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--full", action="store_true", help="Render all cues; default is a four-cue audition")
    parser.add_argument("--voice", default="coral", help="Built-in voice to audition; default coral")
    parser.add_argument("--dry-run", action="store_true", help="Validate the script without API requests")
    args = parser.parse_args()
    script = json.loads((ROOT / "content/yoga-nidra.json").read_text())
    cues = script["cues"] if args.full else script["cues"][:4]
    previous = -1
    for cue in cues:
        if cue["at"] <= previous or not 0 < len(cue["text"]) <= 4096:
            parser.error("Invalid cue order or text length")
        previous = cue["at"]
    print(f"{'Full draft' if args.full else 'Audition'}: {len(cues)} clips, {sum(len(c['text']) for c in cues)} characters; voice {args.voice}.")
    if args.dry_run:
        return
    key = os.environ.get("OPENAI_API_KEY")
    if not key:
        parser.error("OPENAI_API_KEY is not configured. Set it securely in your local environment; do not paste it into chat.")
    output = ROOT / ".audio-build"
    output.mkdir(exist_ok=True)
    clips = []
    for index, cue in enumerate(cues):
        payload = {
            "model": "gpt-4o-mini-tts", "voice": args.voice,
            "input": cue["text"], "instructions": script["voiceInstructions"],
            "response_format": "pcm",
        }
        body = json.dumps(payload).encode()
        cache = output / (hashlib.sha256(body).hexdigest() + ".pcm")
        if cache.exists():
            clip = cache.read_bytes()
        else:
            request = urllib.request.Request(
                "https://api.openai.com/v1/audio/speech", data=body,
                headers={"Authorization": "Bearer " + key, "Content-Type": "application/json"},
            )
            try:
                with urllib.request.urlopen(request, timeout=120) as response:
                    clip = response.read()
            except urllib.error.HTTPError as error:
                sys.exit(f"Voice generation failed (HTTP {error.code}); completed clips are cached for retry.")
            except urllib.error.URLError:
                sys.exit("Could not connect to the voice service; completed clips are cached for retry.")
            if not clip or len(clip) % 2:
                sys.exit("Voice service returned invalid PCM audio")
            cache.write_bytes(clip)
        clips.append(clip)
        print(f"Clip {index + 1}/{len(cues)} ready", flush=True)
    audio, timeline = assemble(cues, clips, script["targetSeconds"] if args.full else 80)
    stem = "yoga-nidra-full" if args.full else "yoga-nidra-audition"
    destination = output / (stem + ".wav")
    with wave.open(str(destination), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(RATE)
        wav.writeframes(audio)
    (output / (stem + ".json")).write_text(json.dumps({
        "title": script["title"], "credit": script["credit"], "source": script["source"],
        "aiNarration": True, "voice": args.voice,
        "durationSeconds": len(audio) / BYTES_PER_SECOND, "cues": timeline,
    }, indent=2))
    print(f"Saved draft to {destination}. Listen and review before app integration.")


if __name__ == "__main__":
    main()
