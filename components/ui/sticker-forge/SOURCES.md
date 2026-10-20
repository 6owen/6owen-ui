# Sticker Forge

The eight TypeScript engine modules in this directory are copied unchanged from the user's local `china-university/apps/web/src/lib/sticker-forge`. That project vendors [CatsJuice/sticker-forge](https://github.com/CatsJuice/sticker-forge/tree/068caa49), revision `068caa49`, under the MIT license. Copyright (c) 2026 CatsJuice. The original source headers and full [license](LICENSE.md) are retained.

- `sticker-forge.ts`: Three.js renderer, pointer and keyboard peeling, Snap release, residue, shadows and spring/laser re-entry.
- `source.ts` / `types.ts`: text, SVG and image preparation, alpha outlines, public options and instance API.
- `shaders.ts` / `material-preview.ts` / `laser-debug.ts`: curl geometry, original/holographic/glitter/reflective finishes and entrance effects.
- `peel-audio.ts` / `audio-source.ts`: optional custom audio. The supplied vendor copy has empty built-in sound URLs and includes no audio files.

The sibling `../sticker-forge.tsx` is a local React adapter with browser-only lazy initialization, prop updates, async teardown and default-muted audio. The preview's badge SVG and text are authored locally. Its image example reuses `assets/glossy-chat/avatar-robot.svg`; preview artwork is not part of the installable component.
