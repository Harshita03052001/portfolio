import type { NextConfig } from "next";

const repository = "portfolio";
const basePath =
  process.env.GITHUB_PAGES === "true" ? `/${repository}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath || undefined,
};

export default nextConfig;
