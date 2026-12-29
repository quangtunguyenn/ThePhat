import Image from "next/image";
import sizesOf from "@/data/image-sizes.json";

export type PhotoName = keyof typeof sizesOf;

/** Ảnh phủ kín khung cha. fit="contain" cho sản phẩm cần thấy trọn hình. */
export function Photo({ name, alt, sizes, focus = "50% 50%", fit = "cover", className = "", priority = false }: {
  name: PhotoName;
  alt: string;
  sizes: string;
  focus?: string;
  fit?: "cover" | "contain";
  className?: string;
  priority?: boolean;
}) {
  return <Image src={name} alt={alt} fill sizes={sizes} preload={priority} className={`${fit === "cover" ? "object-cover" : "object-contain"} ${className}`} style={{ objectPosition: focus }} />;
}
