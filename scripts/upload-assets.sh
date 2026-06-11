#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
# shellcheck source=gcs-assets.config
source "$ROOT/scripts/gcs-assets.config"

DROP="$ROOT/asset-drop"
BUCKET_URI="gs://${GCS_BUCKET}/${GCS_PREFIX}"

if ! command -v gcloud >/dev/null 2>&1; then
  echo "error: gcloud not found. Install via Homebrew or add Google Cloud SDK to PATH." >&2
  exit 1
fi

upload_dir() {
  local kind="$1"
  local src="$DROP/$kind"
  if [[ ! -d "$src" ]]; then
    echo "skip: $src does not exist"
    return 0
  fi
  local count
  count="$(find "$src" -maxdepth 1 -type f ! -name '.gitkeep' | wc -l | tr -d ' ')"
  if [[ "$count" == "0" ]]; then
    echo "skip: no files in asset-drop/$kind/"
    return 0
  fi
  echo "uploading asset-drop/$kind/ → $BUCKET_URI/$kind/"
  gcloud storage cp -r "$src"/* "$BUCKET_URI/$kind/" --project="$GCP_PROJECT"
}

echo "GCS upload → $BUCKET_URI"
upload_dir images
upload_dir videos
echo "done. Base URL: $ASSET_BASE_URL"
