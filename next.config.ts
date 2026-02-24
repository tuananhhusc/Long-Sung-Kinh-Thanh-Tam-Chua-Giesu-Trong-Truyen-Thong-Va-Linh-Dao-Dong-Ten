import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const REPO_NAME = 'Long-Sung-Kinh-Thanh-Tam-Chua-Giesu-Trong-Truyen-Thong-Va-Linh-Dao-Dong-Ten';

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? `/${REPO_NAME}` : "",
  assetPrefix: isProd ? `/${REPO_NAME}/` : "",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
