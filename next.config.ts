import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Disable the Next.js development indicator UI.
  devIndicators: false,

  // Turbopack configuration.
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