"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowIcon } from "@/components/icons";
import { TileFinder } from "@/components/product/TileFinder";
import { Photo } from "@/components/ui/Photo";
import { Slab } from "@/components/ui/Slab";
import { useMotion, WIDE } from "@/lib/motion";

const COLS = 8;
const ROWS = 4;
const cells = Array.from({ length: COLS * ROWS }, (_, i) => (i % COLS) + Math.floor(i / COLS));

/** Biển hiệu xanh với slogan; ảnh căn phòng được "ốp" lộ ra từng viên; ba viên gạch thật dựng trước khung ảnh. */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  useMotion(({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      const q = gsap.utils.selector(root);
      const st = { trigger: q(".hero-frame")[0], start: "top 62%", end: "bottom 40%", scrub: 0.5 };
      // Khung ảnh nở ra hết bề ngang trang
      gsap.fromTo(q(".hero-clip"), { clipPath: () => `inset(0px ${gsap.getProperty(q(".hero-inner")[0], "paddingLeft")}px 0px round 24px)` }, { clipPath: "inset(0px 0px 0px round 0px)", ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".hero-photo"), { scale: 1.1 }, { scale: 1, ease: "none", scrollTrigger: st });
      // Mỗi viên gạch đi lệch nhịp nhau, tạo chiều sâu trước khung ảnh
      q(".hero-tilt").forEach((el, i) => gsap.to(el, { y: [-150, -80, -210][i], rotate: [5, -4, 7][i], ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 } }));
    });
    return () => mm.revert();
  }, root);

  return (
    <section ref={root} id="top" className="relative bg-[linear-gradient(var(--color-blue)_0_62%,#fff_62%)] pt-(--nav-h) wide:bg-[linear-gradient(var(--color-blue)_0_70%,#fff_70%)]">
      <div className="hero-inner gutter relative text-white">
        <h1 className="display pt-7 text-poster wide:pt-[4svh] wide:leading-[1.08]" aria-label="Vững niềm tin, Xây tổ ấm">
          <span aria-hidden="true" className="hero-line"><span className="[--at:0.05s]">Vững niềm tin</span></span>
          <span aria-hidden="true" className="hero-line">
            <span className="gap-[0.22em] [--at:0.17s]"><i className="hero-dash w-[0.9em] min-[1400px]:w-[1.7em]" />Xây tổ ấm</span>
          </span>
        </h1>
        <div className="mt-5 flex flex-col gap-6 pb-8 wide:mt-[2.4svh] wide:max-w-[62%] wide:flex-row wide:items-center wide:justify-between wide:pb-[3.6svh]">
          <p className="max-w-[43ch] text-lead text-white/95">
            Gạch ốp lát, thiết bị vệ sinh, thiết bị bếp và đèn trang trí. Hai showroom tại Mỹ Đức, hơn 2000 m² để bạn xem tận mắt trước khi chọn.
          </p>
          <Link href="/#xe-dua-don" className="btn w-full shrink-0 sm:w-auto">Đăng ký xe đón miễn phí <ArrowIcon className="size-5" /></Link>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute top-[2svh] right-(--gutter) z-20 hidden h-[56svh] w-[31vw] wide:block">
          <div className="hero-slab top-[25%] left-[3%] w-[34%] [--at:0.75s]"><div className="hero-tilt"><Slab name="tiles/3629" alt="" w={60} h={120} sizes="12vw" className="-rotate-[9deg]" /></div></div>
          <div className="hero-slab top-[53%] right-0 w-[45%] [--at:1.05s]"><div className="hero-tilt"><Slab name="tiles/nail-09" alt="" w={60} h={30} sizes="16vw" className="rotate-[7deg]" /></div></div>
          <div className="hero-slab top-[13%] left-[37%] w-[37%] [--at:0.9s]"><div className="hero-tilt"><Slab name="tiles/3618" alt="" w={60} h={120} sizes="12vw" className="rotate-[4deg]" /></div></div>
        </div>
      </div>

      <div className="hero-frame relative">
        <div className="hero-clip relative mx-(--gutter) h-[min(56svh,24rem)] overflow-clip rounded-2xl wide:mx-0 wide:h-[max(27rem,72svh)] wide:rounded-none wide:[clip-path:inset(0px_var(--gutter)_0px_round_24px)]">
          <div className="hero-photo absolute inset-0">
            <Photo name="rooms/pearl-dining" alt="Phòng ăn liền bếp lát gạch Pearl Onyx 120 × 120 cm" sizes="100vw" focus="50% 72%" priority />
          </div>
          <div aria-hidden="true" className="absolute inset-0 grid grid-cols-8 grid-rows-4">
            {cells.map((d, i) => <i key={i} className="lay-cell" style={{ "--d": d } as React.CSSProperties} />)}
          </div>
        </div>
        <div className="gutter relative z-10 -mt-10 wide:absolute wide:inset-x-0 wide:bottom-8 wide:mt-0">
          <TileFinder />
        </div>
      </div>
    </section>
  );
}
