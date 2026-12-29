"use client";

import type Lenis from "lenis";
import { useMotion } from "@/lib/motion";
import { watchDirection } from "@/lib/one-way";

let lenis: Lenis | null = null;
let locked = false;

/** Khoá / mở cuộn trang khi có lớp phủ (menu, hộp xem ảnh). */
export const lockScroll = (on: boolean) => {
  locked = on;
  if (on) lenis?.stop();
  else lenis?.start();
};

/** Cuộn mượt tới một vị trí trên trang. */
export const scrollToY = (y: number) => (lenis ? lenis.scrollTo(y, { duration: 1.4 }) : window.scrollTo(0, y));

export function SmoothScroll() {
  useMotion(({ gsap, ScrollTrigger, Lenis }) => {
    const instance = new Lenis({ lerp: 0.1 });
    lenis = instance;
    if (locked) instance.stop();
    instance.on("scroll", ScrollTrigger.update);
    const oneWay = watchDirection({ gsap, ScrollTrigger }, instance);
    const tick = (time: number) => instance.raf(time * 1000);
    const onAnchor = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      // Nhận cả "#muc" lẫn "/#muc" khi đang ở trang chủ
      const href = (e.target as Element).closest?.('a[href*="#"]')?.getAttribute("href") ?? "";
      const hash = href.startsWith("#") ? href : href.startsWith("/#") && window.location.pathname === "/" ? href.slice(1) : "";
      if (!hash || !document.getElementById(hash.slice(1))) return;
      e.preventDefault(); // Link của Next tự bỏ qua khi đã preventDefault; onClick (đóng menu) vẫn chạy
      window.history.pushState(null, "", hash);
      instance.start();
      oneWay.prepare(hash === "#top" ? null : document.getElementById(hash.slice(1)), 1.8);
      instance.scrollTo(hash === "#top" ? 0 : hash, { duration: 1.8 });
    };
    document.addEventListener("click", onAnchor, true);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      document.removeEventListener("click", onAnchor, true);
      gsap.ticker.remove(tick);
      oneWay.stop();
      instance.destroy();
      lenis = null;
    };
  });
  return null;
}
