import type { NextConfig } from "next";

const assetBaseUrl = process.env.NEXT_PUBLIC_ASSET_BASE_URL?.replace(
  /\/$/,
  "",
);

const nextConfig: NextConfig = {
  async rewrites() {
    if (!assetBaseUrl) return [];
    return [
      {
        source: "/_assets/:path*",
        destination: `${assetBaseUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
