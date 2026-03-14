import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Deploy to Vercel/Node for API route support.
  // For pure static export (no waitlist API), set output: 'export' below.
  // output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
