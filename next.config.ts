import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [75, 84, 90],
    unoptimized: true,
  },
};

export default nextConfig;
