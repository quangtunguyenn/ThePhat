"use client";

import { useState } from "react";
import { Photo } from "@/components/ui/Photo";
import { Slab } from "@/components/ui/Slab";
import sizesOf from "@/data/image-sizes.json";
import { isScene, type Product } from "@/data/products";

/** Viên gạch nghiêng theo con trỏ để thấy độ dày; ảnh nhỏ bên dưới đổi sang ảnh phòng thật. */
export function Gallery({ product: p }: { product: Product }) {
  const [active, setActive] = useState(0);
  const views = [{ photo: p.image, alt: p.name }, ...p.gallery];
  const view = views[active];
  const isTile = p.tile && active === 0;
  const [w, h] = p.tile?.face ?? [1, 1];
  const flat = w > h;
  const contain = !isScene(view.photo);
  const small = view.photo.startsWith("lamp") ? "lamp inset-x-[max(8%,calc(50%-14rem))] top-1/2 -translate-y-1/2" : view.photo.endsWith("guong-50x70") ? "inset-[max(22%,calc(50%-9rem))]" : "inset-[8%]";
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--ry", `${((e.clientX - b.left) / b.width - 0.5) * 34}deg`);
    e.currentTarget.style.setProperty("--rx", `${((e.clientY - b.top) / b.height - 0.5) * -22}deg`);
  };
  return (
    <div className="wide:sticky wide:top-[calc(var(--nav-h)+1.25rem)] wide:self-start">
      <div onPointerMove={tilt} className={`relative aspect-square overflow-clip rounded-3xl wide:aspect-auto wide:h-[min(70svh,46rem)] ${p.tile ? "bg-mist" : p.category === "den-trang-tri" ? "bg-[#1b140e]" : "bg-white ring-1 ring-line ring-inset"}`}>
        {isTile ? (
          <div className="absolute inset-0 grid place-items-center [perspective:1100px]">
            <div className={`transition-transform duration-300 ease-out [transform:rotateY(var(--ry,-14deg))_rotateX(var(--rx,5deg))] ${flat ? "w-[76%]" : w === h ? "h-[70%]" : "h-[84%]"}`}>
              <Slab name={p.image} alt={p.name} w={w} h={h} sizes="(min-width: 1024px) 50vw, 90vw" className={flat ? "w-full" : "h-full"} priority />
            </div>
          </div>
        ) : (
          <div className={`absolute ${contain ? small : "inset-0"}`} style={view.photo.startsWith("lamp") ? { aspectRatio: sizesOf[view.photo].join("/") } : undefined}><Photo key={view.photo} name={view.photo} alt={view.alt} sizes={contain ? "(min-width: 1024px) 45vw, 80vw" : "(min-width: 1024px) 66vw, 130vw"} fit={contain ? "contain" : "cover"} priority={active === 0} /></div>
        )}
      </div>
      {views.length > 1 && (
        <ul className="mt-3 flex gap-3 overflow-x-auto p-1 [scrollbar-width:none]">
          {views.map((v, i) => (
            <li key={v.photo} className="shrink-0">
              <button type="button" onClick={() => setActive(i)} aria-label={`Xem ảnh: ${v.alt}`} aria-pressed={i === active} className={`relative block h-18 w-24 overflow-clip rounded-xl bg-white transition-shadow ${i === active ? "ring-3 ring-blue" : "ring-1 ring-line hover:ring-blue"}`}>
                <Photo name={v.photo} alt="" sizes="6rem" fit={isScene(v.photo) || v.photo.startsWith("tiles") ? "cover" : "contain"} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
