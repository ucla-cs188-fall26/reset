# Breath and body QA

The shared pacer uses the session's existing phase cue and active clock. Box uses 4/4/4/4, Resonance 5/5, and 4-7-8 uses 4/7/8 for four rounds followed by natural breathing. Pausing freezes the visual; own-pace mode and completion remove the pacer and its haptics. Native light impacts occur when entering inhale/exhale, excluding initial mount and resume. Safari can validate visuals but cannot validate native Capacitor impacts; physical iPhone validation remains required.

## Device checklist (pending)

For each assigned practice: open from Library, Begin, inspect prompts and clipping, pause/resume, navigate any cards, finish early, run to completion, and verify the completion record. Check reduced motion, background/foreground, and small iPhone screens. For the three pacers check every phase boundary, hold geometry, and synchronized light taps. Verify that 4-7-8 stops pacing after 76 active seconds.

The assignment's exact list of 14 and its original checklist were not present in the repository. Main deliberately parks Bhastrika, Body Scan, Yoga Nidra, Autogenic Training, Gentle Stretching, and Qigong. Do not silently enable those practices or count skipped tests as device passes. Confirm the assigned list before signing off all 14.

Main has an Android native shell only. Integrate the separate iOS readiness work before native validation, run `npm run build` and `npx cap sync ios` to register Haptics, and rerun this checklist on a physical iPhone/TestFlight build. Simulator and mocked tests cannot establish tactile timing.
