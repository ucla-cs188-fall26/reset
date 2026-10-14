# Yoga Nidra — Rest into sleep

Status: generated and integrated. The app bundles a 16:40 female AI narration in `public/audio/yoga-nidra.m4a` (approximately 2.6 MB). Voice and pacing await user listening review; Android screen-lock/background behavior needs device testing.

Reference: [Satvic Yoga, video supplied by the user](https://www.youtube.com/watch?v=wDykOfImzkM). The user supplied its transcript. The adapted script, player and generated metadata preserve credit. No source recording or music is reused; no affiliation or endorsement is implied.

The script is [content/yoga-nidra.json](../../content/yoga-nidra.json). It follows preparation, comfortable breathing, permission to sleep, forehead/throat, right arm, left arm, torso, right leg, left leg, whole body and a quiet ending. Silence is embedded in the recording. The player does not chime or demand a rating at the end.

## Local rendering

The recording uses [Kokoro ONNX](https://github.com/thewh1teagle/kokoro-onnx), model v1.0, female voice `af_heart`, speed 0.85, English. No API key or runtime speech service is needed. Only generated audio ships with the app; model files and cached PCM clips stay in gitignored `.audio-build/`.

Install Python 3.11 with `kokoro-onnx==0.6.1` and `soundfile==0.14.0` into `.audio-build/venv`. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the wrapper repository's `model-files-v1.1` release into `.audio-build/`. On macOS:

```sh
.audio-build/venv/bin/python scripts/render-nidra-local.py --sample
.audio-build/venv/bin/python scripts/render-nidra-local.py
```

The renderer caches spoken clips, inserts real silence and shifts cues if speech overruns rather than cutting words. It writes WAV, cue metadata and AAC/M4A using macOS `afconvert`. Full output updates `content/yoga-nidra-audio.json` and the bundled audio asset. Sample output remains in `.audio-build/`.

The older `scripts/render-nidra.py` remains an optional OpenAI speech API renderer requiring a configured key and billable requests. It was not used for the bundled recording.

## Playback

Progress follows actual media playback. Pause/resume and leaving the session control the audio; completion stays quiet until the user chooses Finish. The transcript and source credit are collapsible, and the player discloses AI narration. Recommendation duration rounds the recording up to 17 minutes. Media Session controls are provided where supported; native background behavior is not yet verified.
