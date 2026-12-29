# MEDO CUT PRO

Professional video editor foundation for Windows, with an architecture intended to grow toward Android.

## Version 0.2.0

- Import video, audio, and image assets into a local media bin.
- Multi-track timeline with clip selection and duration editing.
- Live preview for the selected video or image.
- Live CSS-based look presets plus brightness, contrast, and saturation controls.
- Per-clip transition selection metadata and audio-level control.
- Save project structure as a `.medocut.json` file.
- Download the selected original asset.

> Important: this is still an editor foundation, not a finished nonlinear rendering engine. Timeline compositing, true transitions, audio mixing, subtitle rendering, and final timeline export are not implemented yet. The “Download selected file” action downloads the original source asset; it does not render the edited timeline.

## Requirements
- Node.js 20+
- npm 10+

## Run
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Next engineering milestones
1. Media metadata probing and robust project relinking.
2. FFmpeg-based timeline renderer and export profiles (H.264/H.265, 1080p/4K).
3. Real transition compositing, audio mixing, waveform generation, and title tracks.
4. Undo/redo, autosave, and project recovery.
5. AI adapters and Android client.
