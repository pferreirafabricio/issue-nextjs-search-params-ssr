import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  skipTrailingSlashRedirect: false,
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
