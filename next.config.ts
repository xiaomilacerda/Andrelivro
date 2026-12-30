import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    remotePatterns: [
      new URL("https://i.ytimg.com/vi/DlKDlWARlrs/hqdefault.jpg"),
    ],
  },
};

export default nextConfig;
