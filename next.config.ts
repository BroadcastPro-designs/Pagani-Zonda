import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Uncomment and set your domain if deploying to a custom domain:
  // basePath: "",
  // assetPrefix: "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
