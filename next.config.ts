import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "starleaders.s3.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
