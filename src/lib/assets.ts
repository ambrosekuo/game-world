const ASSET_BASE_URL =
  process.env.NEXT_PUBLIC_ASSET_BASE_URL?.replace(/\/$/, "") ?? "";

/** Same-origin proxy path; see `/_assets` rewrite in next.config.ts */
export const ASSET_PROXY_PREFIX = "/_assets";

export function assetUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (!ASSET_BASE_URL) return normalized;
  return `${ASSET_PROXY_PREFIX}${normalized}`;
}

export function isProxiedAssetUrl(src: string): boolean {
  return src.startsWith(ASSET_PROXY_PREFIX);
}
