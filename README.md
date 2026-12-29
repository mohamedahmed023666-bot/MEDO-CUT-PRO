# MEDO CUT PRO

Professional video-editing suite for Windows and Android. This repository starts with the desktop foundation and a modular architecture for a shared editing core, media pipeline, effects, transitions, audio, titles, and hybrid AI tools.

## Current status

The first commit provides a runnable desktop UI prototype: media import, preview player, editable multi-track timeline, clip selection, basic trimming controls, project settings, and a polished dark interface. Actual frame-accurate rendering/export, FFmpeg integration, and Android packaging are planned next; controls that are not implemented are clearly marked as coming soon.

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

## Architecture direction
- `apps/desktop`: Electron + React desktop editor
- `apps/android`: Android client (planned)
- `packages/editor-core`: timeline, project model, undo/redo, media metadata (planned)
- `packages/media-engine`: FFmpeg-backed decoding and export (planned)
- `packages/effects`: transitions, filters, titles, audio effects (planned)
- `packages/ai`: hybrid local/cloud AI adapters (planned)

## License
MIT (see `LICENSE`).
