import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // next build 之后生成纯静态文件 /out
  trailingSlash: true, // 让 Next.js 生成的所有 URL 以 / 结尾。
  images: {
    unoptimized: true, // 不优化图像
  },
};

export default nextConfig;
