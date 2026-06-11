# Asset drop (local staging)

Source and scene assets live here. **Contents are gitignored** — only this README and `.gitkeep` files are tracked.

```
asset-drop/
├── images/   Scene PNGs, spritesheets → upload to GCS
├── videos/   Scene MP4s → upload to GCS
└── static/   Local-only: template SVGs, favicon sources, misc (not uploaded)
```

## Upload scene assets

```bash
npm run upload-assets
```

Uploads `images/` and `videos/` to `gs://game-world-static-902935042923/game-world/`.

Public URL base: `https://storage.googleapis.com/game-world-static-902935042923/game-world/`

Reference in code with `assetUrl("/images/your-file.png")` from `@/lib/assets`.

## static/

For files that don't belong on GCS — Next.js template SVGs, favicon work-in-progress, etc. Not synced by the upload script.
