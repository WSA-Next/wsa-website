import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/blog/wsa-installer-how-it-works", destination: "/blog/wsa-next-how-it-works", permanent: true },
      { source: "/blog/building-wsa-installer", destination: "/blog/building-wsa-next", permanent: true },
      { source: "/blog/wsa-installer-v1-2-new-features", destination: "/blog/wsa-next-v1-2-new-features", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
};

export default nextConfig;
