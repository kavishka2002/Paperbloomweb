import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  return {
    // Keep a live dev server's chunks separate from the production export build.
    ...(phase === PHASE_DEVELOPMENT_SERVER ? { distDir: ".next-dev" } : { output: "export" }),
    images: { unoptimized: true },
    trailingSlash: true,
  };
}
