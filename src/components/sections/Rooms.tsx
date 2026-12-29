"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowIcon } from "@/components/icons";
import { Photo, type PhotoName } from "@/components/ui/Photo";
import { Slab } from "@/components/ui/Slab";
import { bySlug } from "@/data/products";
import { useMotion, WIDE } from "@/lib/motion";
import { pinOnce } from "@/lib/one-way";
import { scrollToY } from "@/components/providers/SmoothScroll";
import { useNear } from "@/lib/use-near";

const rooms: { room: string; slug: string; photo: PhotoName; alt: string; why: string }[] = [
  { room: "Phòng khách", slug: "gach-nail-09", photo: "rooms/nail09-living", alt: "Phòng khách trần gỗ lát gạch Nail 09", why: "Đá phiến cam đất hợp với gỗ, che vết bẩn tốt cho nhà nhiều người ra vào." },
  { room: "Phòng ngủ", slug: "gach-grosero-beige", photo: "rooms/grosero-bed", alt: "Phòng ngủ lát gạch Grosero Beige", why: "Khổ lớn, vân nối liền nên sàn gần như không thấy đường ron." },
  { room: "Phòng tắm", slug: "gach-39003", photo: "rooms/39003-bath", alt: "Phòng tắm ốp gạch Vitto 39003", why: "Mặt mờ mịn đỡ loá đèn, vân chéo giúp phòng nhỏ trông cao hơn." },
  { room: "Sân thượng", slug: "gach-nail-01", photo: "rooms/nail01-yard", alt: "Sân thượng lát gạch Nail 01 lúc hoàng hôn", why: "Chống trượt R10 và hút nước dưới 0,5%, lát được ngoài trời." },
];
const COLS = 6;
const ROWS = 4;
const cells = Array.from({ length: COLS * ROWS }, (_, i) => ({ c: i % COLS, r: Math.floor(i / COLS) }));
const last = rooms.length - 1;

/** Mỗi loại phòng một mẫu gạch: cuộn tới đâu, ảnh phòng được ốp thay từng ô tới đó, viên mẫu bên trái lật theo. */
export function Rooms() {
  const root = useRef<HTMLElement>(null);
  const goTo = useRef<(i: number) => void>(() => {});
  const near = useNear(root);
  useMotion(({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      const q = gsap.utils.selector(root);
      const track = q(".track")[0] as HTMLElement;
      const info = q(".room-info");
      const slabs = q(".room-slab");
      const names = q(".room-name");
      gsap.set([info.slice(1), slabs.slice(1)], { autoAlpha: 0 });
      gsap.set(names.slice(1), { opacity: 0.6 });
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      tl.to({}, { duration: 0.3 });
      const stops = [0];
      for (let i = 1; i <= last; i++) {
        const at = tl.duration();
        tl.fromTo(q(`.scene-${i} .cell`), { scale: 0, rotate: 8 }, { scale: 1.004, rotate: 0, duration: 0.5, ease: "power2.out", stagger: { grid: [ROWS, COLS], from: i % 2 ? [ROWS - 1, 0] : [0, COLS - 1], amount: 0.5 } }, at)
          .to(slabs[i - 1], { rotateY: -90, duration: 0.35, ease: "power2.in" }, at + 0.1)
          .set(slabs[i - 1], { autoAlpha: 0 }, at + 0.45)
          .fromTo(slabs[i], { rotateY: 90 }, { rotateY: 0, duration: 0.4, ease: "power2.out" }, at + 0.45)
          .set(slabs[i], { autoAlpha: 1 }, at + 0.45)
          .to(info[i - 1], { y: -20, autoAlpha: 0, duration: 0.25 }, at + 0.15)
          .fromTo(info[i], { y: 24 }, { y: 0, autoAlpha: 1, duration: 0.3, ease: "power2.out" }, at + 0.5)
          .to(names[i - 1], { opacity: 0.6, duration: 0.2 }, at + 0.35)
          .to(names[i], { opacity: 1, duration: 0.2 }, at + 0.35)
          // Đủ ô rồi thì thay bằng một ảnh liền, không còn đường nối mảnh giữa các ô
          .set(q(`.scene-${i} .whole`), { autoAlpha: 1 }, at + 1)
          .to({}, { duration: 0.45 });
        stops.push(at + 1.05);
      }
      const trigger = tl.scrollTrigger!;
      const pin = pinOnce({ track, timeline: tl, trigger });
      // Bấm tên phòng: đang ghim thì cuộn tới đúng đoạn, đã gập rồi thì chạy thẳng tới cảnh đó
      goTo.current = (i) => {
        const at = i === last ? 1 : stops[i] / tl.duration();
        if (pin.isFolded()) gsap.to(tl, { progress: at, duration: 1.1, ease: "power2.inOut", overwrite: true });
        else scrollToY(trigger.start + (trigger.end - trigger.start) * at);
      };
      return () => {
        goTo.current = () => {};
        pin.release();
      };
    });
    return () => mm.revert();
  }, root);

  return (
    <section ref={root} id="goi-y" className="bg-white">
      <div className="track hidden h-[400svh] wide:block">
        <div className="sticky top-0 grid h-svh grid-cols-[minmax(22rem,34vw)_1fr] gap-[4vw] overflow-clip pt-[calc(var(--nav-h)+4svh)] pb-[5svh] pl-(--gutter)">
          <div className="flex min-h-0 flex-col justify-between">
            <h2 className="display text-title">Mỗi phòng hợp một loại gạch</h2>
            <div className="relative my-6 min-h-0 flex-1 [perspective:1200px]">
              {rooms.map(({ slug }) => {
                const p = bySlug(slug)!;
                const [w, h] = p.tile!.face;
                return (
                  <div key={slug} className="room-slab absolute inset-0 grid place-items-center">
                    <div className={w > h ? "w-[78%]" : "h-[min(31svh,22rem)]"}>
                      <Slab name={p.image} alt={`Mẫu ${p.name}`} w={w} h={h} sizes="26vw" className={w > h ? "w-full" : "h-full"} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="grid min-h-[12.5rem]">
              {rooms.map((r) => <div key={r.slug} className="room-info [grid-area:1/1]"><Info {...r} /></div>)}
            </div>
          </div>
          <div className="relative overflow-clip rounded-l-3xl [container-type:size]">
            <Photo name={rooms[0].photo} alt={rooms[0].alt} sizes="62vw" />
            {rooms.slice(1).map((r, i) => (
              <div key={r.slug} role="img" aria-label={r.alt} className={`scene-${i + 1} absolute inset-0`}>
                {cells.map(({ c, r: row }) => (
                  <div key={`${c}-${row}`} className="cell absolute overflow-clip" style={{ left: `${(c * 100) / COLS}%`, top: `${(row * 100) / ROWS}%`, width: `${100 / COLS}%`, height: `${100 / ROWS}%` }}>
                    <div className="absolute h-[100cqh] w-[100cqw] bg-cover bg-center" style={{ left: `${(-c * 100) / COLS}cqw`, top: `${(-row * 100) / ROWS}cqh`, backgroundImage: near ? `url(/images/${r.photo}-1280.avif)` : undefined }} />
                  </div>
                ))}
                <div className="whole invisible absolute inset-0 bg-cover bg-center opacity-0" style={{ backgroundImage: near ? `url(/images/${r.photo}-1280.avif)` : undefined }} />
              </div>
            ))}
            <ol className="absolute top-7 left-7 flex rounded-xl bg-white px-2 font-semibold text-blue">
              {rooms.map((r, i) => <li key={r.room} className="room-name"><button type="button" onClick={() => goTo.current(i)} className="min-h-12 px-3 whitespace-nowrap hover:underline hover:underline-offset-6">{r.room}</button></li>)}
            </ol>
          </div>
        </div>
      </div>

      {/* Điện thoại: vuốt ngang, không giữ màn hình */}
      <div className="py-16 wide:hidden">
        <h2 className="display gutter text-title">Mỗi phòng hợp một loại gạch</h2>
        <ul className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-(--gutter) px-(--gutter) [scrollbar-width:none]">
          {rooms.map((r) => {
            const p = bySlug(r.slug)!;
            const [w, h] = p.tile!.face;
            return (
              <li key={r.slug} className="w-[82vw] max-w-[26rem] shrink-0 snap-start">
                <div className="relative aspect-[4/3] overflow-clip rounded-2xl"><Photo name={r.photo} alt={r.alt} sizes="82vw" /></div>
                <div className={`relative z-10 -mt-14 ml-4 ${w > h ? "w-32" : "w-16"}`}><Slab name={p.image} alt="" w={w} h={h} sizes="33vw" /></div>
                <p className="mt-5 font-semibold text-blue">{r.room}</p>
                <Info {...r} />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Info({ slug, why }: (typeof rooms)[number]) {
  const p = bySlug(slug)!;
  return (
    <>
      <h3 className="display text-head">{p.name}</h3>
      <p className="mt-1 font-medium">{p.brief}</p>
      <p className="mt-2 max-w-[42ch] text-soft">{why}</p>
      <Link href={`/san-pham/${slug}`} className="link mt-1">Xem thông số <ArrowIcon className="size-5" /></Link>
    </>
  );
}
