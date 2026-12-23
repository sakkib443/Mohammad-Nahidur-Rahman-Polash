import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Netlify build: a plain static site, no server and no functions.
  output: "export",

  images: {
    // Only the sizes this 440px-wide layout can actually use.
    imageSizes: [64, 96, 128, 220, 256, 384],
    deviceSizes: [440, 640, 880],
    // A static export ships no image optimiser, so images are served as they are.
    unoptimized: true,
    formats: ["image/avif", "image/webp"],
    // Photos uploaded after deployment live in Vercel Blob, not in public/.
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },

  // Security headers live in public/_headers: a static export has no server
  // to run next.config headers().
};

export default nextConfig;
