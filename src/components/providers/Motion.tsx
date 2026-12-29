"use client";

import { usePathname } from "next/navigation";
import { useMotion, WIDE } from "@/lib/motion";

/**
 * Hiệu ứng cuộn dùng chung, gắn bằng thuộc tính HTML nên section vẫn là Server Component:
 *   data-split      tiêu đề trồi lên theo từng từ
 *   data-ink        câu dẫn chuyển từ xám sang đậm theo nhịp cuộn
 *   data-rise       khối trượt lên ("children": các con nối đuôi nhau)
 *   data-lay        khung ảnh được "ốp" vào chỗ: mở từ dưới lên, ảnh thu về đúng cỡ
 *   data-drift="8"  trôi lệch nhịp khi cuộn (% chiều cao)
 * Trạng thái ẩn chỉ do JS đặt: nếu JS lỗi, nội dung vẫn hiện đủ. Màn hình nhỏ hiện nội dung ngay.
 */
function Effects() {
  useMotion(({ gsap, ScrollTrigger, SplitText, keep }) => {
    let alive = true;
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh());

    const mm = gsap.matchMedia();
    mm.add(WIDE, (_, contextSafe) => {
      // Khối đã nằm trong màn hình lúc GSAP tới thì để yên, tránh hiện rồi ẩn rồi hiện
      const all = (s: string) => gsap.utils.toArray<HTMLElement>(s).filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
      const splits: InstanceType<typeof SplitText>[] = [];
      let on = true;
      const once = (trigger: HTMLElement, tween: gsap.core.Tween | gsap.core.Timeline, start = "top 88%") =>
        ScrollTrigger.create({ trigger, start, once: true, onEnter: () => tween.play() });

      all("[data-rise]").forEach((el) => {
        const t = el.dataset.rise === "children" ? Array.from(el.children) : el;
        once(el, gsap.from(t, { y: 44, autoAlpha: 0, duration: 0.95, stagger: 0.08, paused: true, clearProps: "transform,opacity,visibility" }), "top 90%");
      });

      all("[data-lay]").forEach((el) => {
        const img = el.querySelector("img,video");
        const tl = gsap.timeline({ paused: true });
        tl.from(el, { clipPath: "inset(100% 0% 0% 0% round 1.25rem)", duration: 1.15, ease: "expo.inOut", clearProps: "clipPath" });
        if (img) tl.from(img, { scale: 1.25, duration: 1.6, ease: "expo.out", clearProps: "transform" }, 0.3);
        once(el, tl);
      });

      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const d = Number(el.dataset.drift);
        gsap.fromTo(el, { yPercent: d }, { yPercent: -d, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: 0.6 } });
      });

      // Tách chữ sau khi font sẵn sàng để không lệch dòng
      const heads = all("[data-split]");
      const inks = all("[data-ink]");
      const splitText = contextSafe!(() => {
        if (!on) return;
        heads.forEach((el) => {
          const split = SplitText.create(el, { type: "words", mask: "words", wordsClass: "sp", aria: "none" });
          splits.push(split);
          once(el, gsap.from(split.words, { yPercent: 120, duration: 1.05, ease: "expo.out", stagger: 0.06, paused: true }));
        });
        inks.forEach((el) => {
          const split = SplitText.create(el, { type: "words", aria: "none" });
          splits.push(split);
          gsap.fromTo(split.words, { color: "#b3bbd3" }, { color: "#0d1433", ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 50%", scrub: 0.4, onLeave: keep } });
        });
      });
      document.fonts.ready.then(() => splitText());

      return () => {
        on = false;
        splits.forEach((s) => s.revert());
      };
    });
    return () => {
      alive = false;
      mm.revert();
    };
  });
  return null;
}

/** Gắn lại hiệu ứng mỗi khi sang trang khác. */
export const Motion = () => <Effects key={usePathname()} />;
