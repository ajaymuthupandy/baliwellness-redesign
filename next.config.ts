import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Only one allowed quality: every <Image> snaps to it, so the whole site
    // re-encodes at 90 instead of Next's default 75 (which visibly smears the
    // already-compressed source JPEGs).
    qualities: [90],
    // WebP only: every format is a separate Vercel transformation, and AVIF
    // costs far more CPU per encode for a modest byte saving.
    formats: ["image/webp"],
    // A short ladder keeps the number of cached variants (and Vercel image
    // usage) low; sources are capped at 2400px by scripts/optimize-images.mjs.
    deviceSizes: [640, 828, 1200, 1920, 2400],
    imageSizes: [96, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 365,
  },
};

export default nextConfig;
