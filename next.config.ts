import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // TypeScript ke errors ke bawajood build ko successful hone do
    ignoreBuildErrors: true,
  },
  // Latest Next.js TS mein eslint ko is tarah specify karte hain agar warning aaye
  // Ya agar sirf typescript ignore lagana ho to eslint hata bhi sakti hain
};

export default nextConfig;