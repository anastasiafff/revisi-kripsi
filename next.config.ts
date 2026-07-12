import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "inhcmguyxwkgynpxagld.supabase.co",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true, // set to false in production!
    /* config options here */
  },
  // eslint: {
  //   ignoreDuringBuilds: true, // set to false in production!
  // },
};

export default nextConfig;
