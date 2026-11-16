#!/usr/bin/env python3
"""Render the adapted script locally with Kokoro; no service key or runtime API.

Run with .audio-build/venv/bin/python after installing kokoro-onnx and soundfile.
Model files live in .audio-build; only generated audio is bundled into the app.
"""
import argparse
import hashlib
import importlib.util
import json
from pathlib import Path
import subprocess
import wave

import numpy as np
from kokoro_onnx import Kokoro

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("render_nidra", Path(__file__).with_name("render-nidra.py"))
renderer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(renderer)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--sample", action="store_true")
    args = parser.parse_args()
    script = json.loads((ROOT / "content/yoga-nidra.json").read_text())
    cues = script["cues"][:4] if args.sample else script["cues"]
    work = ROOT / ".audio-build"
    model = Kokoro(str(work / "kokoro-v1.0.onnx"), str(work / "voices-v1.0.bin"))
    clips = []
    for i, cue in enumerate(cues):
        key = hashlib.sha256(("kokoro-v1.0-af_heart-.85-" + cue["text"]).encode()).hexdigest()
        cache = work / (key + ".pcm")
        if cache.exists():
            clip = cache.read_bytes()
        else:
            samples, rate = model.create(cue["text"], voice="af_heart", speed=.85, lang="en-us")
            if rate != renderer.RATE:
                raise ValueError("Unexpected sample rate")
            clip = (np.clip(samples, -1, 1) * 32767).astype("<i2").tobytes()
            cache.write_bytes(clip)
        clips.append(clip)
        print(f"Narration {i + 1}/{len(cues)} ready", flush=True)
    audio, timeline = renderer.assemble(cues, clips, 80 if args.sample else script["targetSeconds"])
    stem = "yoga-nidra-sample" if args.sample else "yoga-nidra"
    wav_path = work / (stem + ".wav")
    with wave.open(str(wav_path), "wb") as wav:
        wav.setnchannels(1)
        wav.setsampwidth(2)
        wav.setframerate(renderer.RATE)
        wav.writeframes(audio)
    destination = work if args.sample else ROOT / "public/audio"
    destination.mkdir(exist_ok=True, parents=True)
    metadata = {
        "title": script["title"], "credit": script["credit"], "source": script["source"],
        "aiNarration": True, "voice": "Kokoro af_heart", "speed": .85,
        "durationSeconds": len(audio) / renderer.BYTES_PER_SECOND, "cues": timeline,
        "src": "/audio/yoga-nidra.m4a",
    }
    metadata_path = work / (stem + ".json") if args.sample else ROOT / "content/yoga-nidra-audio.json"
    metadata_path.write_text(json.dumps(metadata, indent=2))
    subprocess.run(["afconvert", "-f", "m4af", "-d", "aac", "-b", "64000", str(wav_path), str(destination / (stem + ".m4a"))], check=True)
    print(f"Rendered {metadata['durationSeconds']:.1f}s to {destination / (stem + '.m4a')}", flush=True)


if __name__ == "__main__":
    main()
