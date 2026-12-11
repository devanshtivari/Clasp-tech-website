import type { NextConfig } from "next";

// Static export: every route is prerendered to HTML at build time.
// cacheComponents and partialPrefetching are not supported with output: "export".
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
