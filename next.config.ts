import type { NextConfig } from "next";

const config: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: process.env.PORTFOLIO_PREVIEW_HOST ? [process.env.PORTFOLIO_PREVIEW_HOST] : [],
  async rewrites() {
    return process.env.NODE_ENV === "development"
      ? [{ source: "/__preview_revision", destination: "/preview-version.txt" }]
      : [];
  },
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      { source: "/night", destination: "/en", permanent: false },
    ];
  },
};

export default config;
