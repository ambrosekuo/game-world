---
name: upload-gcs-assets
description: Upload game-world images and videos to GCP Cloud Storage, wire them in the app via assetUrl(), and manage the local asset-drop staging folder. Use when adding, replacing, or hosting scene assets, uploading to GCS, syncing asset-drop, or configuring NEXT_PUBLIC_ASSET_BASE_URL.
---

# Upload GCS Assets (game-world)

## Infrastructure (do not change without asking)

| Setting | Value |
|---------|-------|
| GCP project | `mimetic-slate-235301` |
| Bucket | `gs://game-world-static-902935042923` |
| GCS prefix | `game-world/` |
| Public base URL | `https://storage.googleapis.com/game-world-static-902935042923/game-world` |

**Never** upload to the `comeforhealth` project or `comeforhealth_cloudbuild` bucket.

## Local staging folder

Drop new files here (gitignored — safe for large PNGs/MP4s):

```
asset-drop/
├── images/   → uploads to gs://…/game-world/images/
├── videos/   → uploads to gs://…/game-world/videos/
└── static/   → local-only (SVGs, favicon sources; not uploaded)
```

`public/` is reserved for web-origin files only (robots.txt, manifest, etc.). Scene assets are on GCS, not in `public/`.

Tracked in git: folder structure + `asset-drop/README.md` only.

## Prerequisites

1. `gcloud` on PATH (`brew install --cask gcloud-cli`; if cask post-install fails, see [reference.md](reference.md))
2. Authenticated: `gcloud auth login`
3. Default project: `gcloud config set project mimetic-slate-235301`
4. `.env.local` contains:
   ```
   NEXT_PUBLIC_ASSET_BASE_URL=https://storage.googleapis.com/game-world-static-902935042923/game-world
   ```

## Upload workflow

Copy this checklist and track progress:

```
- [ ] Files placed in asset-drop/images/ or asset-drop/videos/
- [ ] Run upload script
- [ ] Verify at least one URL returns HTTP 200
- [ ] Components reference paths via assetUrl("/images/…") or assetUrl("/videos/…")
- [ ] Restart dev server if .env.local changed
```

**Upload everything in asset-drop:**

```bash
npm run upload-assets
```

Or directly:

```bash
bash scripts/upload-assets.sh
```

**Upload a single file:**

```bash
gcloud storage cp asset-drop/images/my-file.png \
  gs://game-world-static-902935042923/game-world/images/my-file.png
```

## Wire assets in code

Use logical paths; `assetUrl()` prepends the GCS base URL from env:

```tsx
import { assetUrl } from "@/lib/assets";

<img src={assetUrl("/images/foreground-grass-primary.png")} alt="" />
<video src={assetUrl("/videos/clouds-loop.mp4")} />
```

Helper lives in `src/lib/assets.ts`. If `NEXT_PUBLIC_ASSET_BASE_URL` is unset, paths fall back to local `/images/…` and `/videos/…`.

## Verify upload

```bash
curl -sI "https://storage.googleapis.com/game-world-static-902935042923/game-world/images/foreground-grass-primary.png" | head -1
# expect: HTTP/2 200
```

List remote objects:

```bash
gcloud storage ls gs://game-world-static-902935042923/game-world/images/
gcloud storage ls gs://game-world-static-902935042923/game-world/videos/
```

## New asset checklist

When adding a scene asset end-to-end:

1. Drop file in `asset-drop/images/` or `asset-drop/videos/`
2. `npm run upload-assets`
3. Reference in component with `assetUrl("/images/filename.png")`
4. Optionally keep a copy in `asset-drop/` for local source files (prefer over `public/` for large media)

## Troubleshooting

| Problem | Fix |
|---------|-----|
| `gcloud: command not found` | `export PATH="/opt/homebrew/bin:/opt/homebrew/share/google-cloud-sdk/bin:$PATH"` or reinstall cask |
| Cask install rolls back | Run `PATH="/opt/homebrew/bin:$PATH" gcloud config virtualenv create --python-to-use /usr/local/bin/python3.11` then symlink bins — see [reference.md](reference.md) |
| 403 on upload | `gcloud auth login`; confirm project is `mimetic-slate-235301` |
| 403 in browser | Bucket needs `allUsers:objectViewer` on `roles/storage.objectViewer` |
| Asset 404 in app | Check filename matches; confirm upload path under `game-world/` prefix |

## Additional resources

- Homebrew / gcloud install quirks: [reference.md](reference.md)
