import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },
  async redirects() {
    return [
      {
        // A política do MindRack mudou para o site do app.
        source: "/mindrack/privacidade",
        destination: "https://mindrack.app/privacidade/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
