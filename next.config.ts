import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the dev-only Next.js badge; build errors still show the overlay.
  devIndicators: false,
  cacheComponents: true,
  partialPrefetching: true,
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
