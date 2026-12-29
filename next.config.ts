import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Ảnh đã dựng sẵn từng cỡ bằng `npm run images`; các cỡ phải khớp WIDTHS trong scripts/build-images.mjs
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [480, 828, 1280, 1920],
    imageSizes: [],
  },
  // Ảnh và video không đổi tên khi sửa: giữ 7 ngày, sau đó dùng bản cũ trong lúc kiểm tra bản mới
  headers: async () => [{ source: "/:kind(images|videos)/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" }] }],
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
