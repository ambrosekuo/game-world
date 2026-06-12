# GCS Assets — Reference

## Bucket layout

```
gs://game-world-static-902935042923/
└── game-world/
    ├── images/
    │   ├── foreground-grass-primary.png
    │   ├── tree-spritesheet.png
    │   └── …
    └── videos/
        ├── clouds-loop.mp4
        └── grass-growing.mp4
```

Public URL pattern:

```
https://storage.googleapis.com/game-world-static-902935042923/game-world/{images|videos}/{filename}
```

## Homebrew gcloud install (macOS)

If `brew install --cask gcloud-cli` fails on virtualenv:

```bash
brew install virtualenv
PATH="/opt/homebrew/bin:$PATH" gcloud config virtualenv create --python-to-use /usr/local/bin/python3.11
for bin in gcloud gsutil bq; do
  ln -sf "/opt/homebrew/share/google-cloud-sdk/bin/$bin" "/opt/homebrew/bin/$bin"
done
```

## Public read IAM (already applied)

```bash
gcloud storage buckets add-iam-policy-binding gs://game-world-static-902935042923 \
  --member=allUsers \
  --role=roles/storage.objectViewer
```

## CORS (required for canvas / Spritesheet chroma key)

Cross-origin images used with `canvas.getImageData()` need CORS. Config lives in `scripts/gcs-cors.json`. Apply or update with:

```bash
gcloud storage buckets update gs://game-world-static-902935042923 \
  --cors-file=scripts/gcs-cors.json \
  --project=mimetic-slate-235301
```

Spritesheet sets `image.crossOrigin = "anonymous"` before loading.

## Create bucket (one-time, already done)

Only if setting up a fresh environment — use a non-ComeForHealth project with billing enabled:

```bash
gcloud storage buckets create gs://game-world-static-902935042923 \
  --project=mimetic-slate-235301 \
  --location=US \
  --uniform-bucket-level-access
```
