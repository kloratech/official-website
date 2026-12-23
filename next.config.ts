import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets phones on the same Wi-Fi run the dev server (npm run dev). No effect on the live site.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
