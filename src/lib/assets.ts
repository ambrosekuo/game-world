const ASSET_BASE_URL =
  process.env.NEXT_PUBLIC_ASSET_BASE_URL?.replace(/\/$/, "") ?? "";

export function assetUrl(path: string): string {
  if (!ASSET_BASE_URL) return path;
  return `${ASSET_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
