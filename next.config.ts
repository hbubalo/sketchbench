import type { NextConfig } from "next";

// Static export: the page builds to plain HTML in out/ (taste-skill checks the built page).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
