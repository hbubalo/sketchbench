import type { NextConfig } from "next";

// Static export: the page builds to plain HTML in out/ (taste-skill checks the built page).
const nextConfig: NextConfig = {
  output: "export",
  // "/sketchbench" on GitHub Pages (the deploy workflow sets it), empty locally
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
