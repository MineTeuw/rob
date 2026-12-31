import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // The recreation serves all assets locally from /public.
    unoptimized: true,
  },
  async redirects() {
    return [
      // Legacy SEO landing page for ROB RUN resolves to the product page.
      { source: "/rob-run-cheats-hacks-aimbot-esp-wallhacks", destination: "/products/rob-run-external-cheat", permanent: false },
      { source: "/store/product/:path*", destination: "/products", permanent: false },
    ];
  },
};

export default nextConfig;
