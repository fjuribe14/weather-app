import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dka575ofm4ao0.cloudfront.net",
      },
    ],
  },
};

export default nextConfig;
