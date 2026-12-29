import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Slab } from "@/components/ui/Slab";
import sizesOf from "@/data/image-sizes.json";
import { isScene, vnd, type Product } from "@/data/products";

export function Price({ p, big = false }: { p: Product; big?: boolean }) {
  return (
    <span className="flex flex-wrap items-baseline gap-x-2.5">
      <span className={`display text-blue ${big ? "text-[clamp(1.8rem,1.3rem+1.6vw,2.7rem)]" : "text-[1.15rem]"}`}>{vnd(p.price)}{p.tile && <small className={`font-sans font-medium text-soft ${big ? "text-lg" : "text-sm"}`}>/m²</small>}</span>
      {p.oldPrice && <s className={`text-soft ${big ? "text-lg" : "text-sm"}`}>{vnd(p.oldPrice)}</s>}
    </span>
  );
}

/** Thẻ sản phẩm. Gạch hiện nguyên viên đúng tỉ lệ, rê chuột vào thì viên gạch nghiêng ra khỏi nền. */
export function ProductCard({ p, sizes = "(min-width: 1024px) 23vw, 46vw" }: { p: Product; sizes?: string }) {
  const [w, h] = p.tile?.face ?? [1, 1];
  const lamp = p.category === "den-trang-tri";
  const scene = isScene(p.image);
  return (
    <Link href={`/san-pham/${p.slug}`} className="group flex h-full flex-col">
      <div className={`relative aspect-square overflow-clip rounded-2xl ${lamp ? "bg-[#1b140e]" : p.tile ? "bg-mist" : "bg-white ring-1 ring-line ring-inset"}`}>
        {p.tile ? (
          <div className="absolute inset-0 grid place-items-center [perspective:900px]">
            <div className={`transition-transform duration-600 ease-out-soft group-hover:[transform:rotateY(-24deg)_rotateX(7deg)_scale(1.05)] ${w > h ? "w-[78%]" : w === h ? "w-[68%]" : "w-[39%]"}`}>
              <Slab name={p.image} alt={p.name} w={w} h={h} sizes={sizes} />
            </div>
          </div>
        ) : (
          <div className={`absolute transition-transform duration-600 ease-out-soft group-hover:scale-105 ${scene ? "inset-0" : lamp ? "lamp inset-x-[7%] top-1/2 -translate-y-1/2" : p.image.endsWith("guong-50x70") ? "inset-[24%]" : "inset-[11%]"}`} style={lamp ? { aspectRatio: sizesOf[p.image].join("/") } : undefined}>
            {/* Ảnh ngang phủ khung vuông bị cắt hai bên, nên xin file rộng hơn khung */}
            <Photo name={p.image} alt={p.name} sizes={scene ? "(min-width: 1024px) 36vw, 70vw" : sizes} fit={scene ? "cover" : "contain"} />
          </div>
        )}
      </div>
      <h3 className="mt-4 leading-snug font-semibold transition-colors group-hover:text-blue">{p.name}</h3>
      <p className="mt-1 mb-2 text-sm text-soft wide:text-[0.9375rem]">{p.brief}</p>
      <div className="mt-auto"><Price p={p} /></div>
    </Link>
  );
}
