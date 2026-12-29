# MEDO CUT PRO

Arabic-first desktop video editor foundation built with React, TypeScript, Electron and FFmpeg.

## Version 0.3.0 — first desktop timeline export

- Import local video, image and audio files.
- Multi-track editing workspace and clip controls.
- Export a real MP4 from the desktop app using the bundled FFmpeg binary.
- Video clips on VIDEO 01 are rendered sequentially in timeline order.
- Audio clips on VOICE OVER and MUSIC are mixed and delayed according to their timeline start.
- Output aspect presets: 16:9, 9:16, 1:1 and 4:5.
- H.264 video, AAC audio (when audio tracks are included), 30 FPS, 1080-class output.

## Current export limits

This is the first functional export milestone, not yet a full professional NLE renderer:
- Video clips on VIDEO 01 are concatenated sequentially; their timeline gaps, overlaps, and other video tracks are not composited yet.
- Per-clip CSS look filters, brightness/contrast/saturation, and transition choices are preview/settings only and are not yet baked into the exported file.
- Original audio embedded inside video files is not included in this first export path.
- Export quality is currently fixed to H.264 CRF 20 at 30 FPS; dedicated 4K/H.265/GPU profiles are future work.
- The renderer currently uses the selected clip durations from the timeline; source in/out trimming and waveform/title/caption rendering are future milestones.
- Export requires the Electron desktop app. Browser preview mode cannot access local native FFmpeg.

## Requirements
- Node.js 20+
- npm 10+

## Run
```bash
npm install
npm run dev
```

## Desktop development
```bash
npm run desktop:dev
```

## Build
```bash
npm run build
```
