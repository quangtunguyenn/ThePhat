import sizesOf from "@/data/image-sizes.json";

const WIDTHS = [480, 828, 1280, 1920];

/** "hero/kiss" + cỡ 828 → /images/hero/kiss-828.avif. Không xin cỡ lớn hơn cỡ lớn nhất đã dựng. */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  const original = sizesOf[src as keyof typeof sizesOf]?.[0] ?? 1920;
  const largest = WIDTHS.filter((_, i) => i === 0 || WIDTHS[i - 1] < original).pop()!;
  return `/images/${src}-${Math.min(width, largest)}.avif`;
}
