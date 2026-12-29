import { Photo, type PhotoName } from "./Photo";

/** Viên gạch thật có độ dày: cạnh gạch vẽ bằng bóng cứng, đúng tỉ lệ khổ gạch. */
export function Slab({ name, alt, w, h, sizes, className = "", priority }: { name: PhotoName; alt: string; w: number; h: number; sizes: string; className?: string; priority?: boolean }) {
  return (
    <div className={`slab relative ${className}`} style={{ aspectRatio: `${w}/${h}` }}>
      <Photo name={name} alt={alt} sizes={sizes} priority={priority} />
    </div>
  );
}
