"use client";

import type Lenis from "lenis";

/**
 * Section giữ màn hình (hero, đối lập, album) chỉ kéo dài khi cuộn XUỐNG.
 * Đi qua rồi thì gập lại còn đúng một màn hình ở trạng thái cuối, nên cuộn LÊN không phải tua ngược.
 * Khi section đã nằm hẳn dưới màn hình thì mở lại, lần cuộn xuống sau vẫn đủ hiệu ứng.
 */
export type Pinned = {
  track: HTMLElement;
  timeline: gsap.core.Timeline;
  trigger: ScrollTrigger;
  folded: boolean;
  /** Hero: về tới đầu trang thì tự chạy ngược nhanh về hình ban đầu. */
  rewindAtTop?: boolean;
};
type Kit = Pick<typeof import("./gsap"), "gsap" | "ScrollTrigger">;

const SETTLE = 160;
const pins = new Set<Pinned>();

export function pinOnce(pin: Omit<Pinned, "folded">) {
  const item: Pinned = { ...pin, folded: false };
  pins.add(item);
  return {
    isFolded: () => item.folded,
    release: () => {
      pins.delete(item);
      item.track.style.height = "";
    },
  };
}

export function watchDirection({ gsap, ScrollTrigger }: Kit, lenis: Lenis) {
  let timer: ReturnType<typeof setTimeout>;
  let busyUntil = 0;

  // Hero nằm sát đầu trang: gập quá sớm sẽ đưa trang về vị trí 0 và bị hiểu là khách đã về đầu trang
  const isPast = (p: Pinned) => p.track.getBoundingClientRect().bottom <= (p.rewindAtTop ? window.innerHeight * 0.6 : window.innerHeight + 1);

  const fold = (except?: Element | null) => {
    const y = window.scrollY;
    let shift = 0;
    // Chốt danh sách trước khi gập: gập một section sẽ kéo các section sau lên
    const passed = [...pins].filter((p) => !p.folded && !except?.contains(p.track) && isPast(p));
    passed.forEach((p) => {
      const before = p.track.offsetHeight;
      p.folded = true;
      p.trigger.disable(false);
      gsap.to(p.timeline, { progress: 1, duration: 0.4, ease: "power2.out", overwrite: true });
      p.track.style.height = "100svh";
      shift += before - p.track.offsetHeight;
    });
    if (!shift) return false;
    // Phần bị gập nằm phía trên: lùi vị trí cuộn đúng bấy nhiêu nên hình trên màn hình đứng yên
    const rest = lenis.targetScroll - lenis.animatedScroll;
    const gliding = lenis.isScrolling === "smooth";
    lenis.resize();
    lenis.scrollTo(y - shift, { immediate: true, force: true });
    if (gliding) lenis.scrollTo(y - shift + rest, { lerp: 0.1, programmatic: false });
    return true;
  };

  const unfold = () => {
    let changed = false;
    pins.forEach((p) => {
      if (!p.folded) return;
      const below = p.track.getBoundingClientRect().top >= window.innerHeight - 1;
      const top = p.rewindAtTop && window.scrollY < 4;
      if (!below && !top) return;
      p.folded = false;
      p.track.style.height = "";
      changed = true;
      // enable() tự refresh sẽ trả trang về vị trí cuộn cũ, nên tắt phần đó và refresh chung một lần
      const arm = () => p.trigger.enable(true, false);
      if (below) {
        gsap.killTweensOf(p.timeline);
        p.timeline.progress(0);
        arm();
      } else {
        const done = () => {
          arm();
          ScrollTrigger.refresh();
        };
        gsap.to(p.timeline, { progress: 0, duration: 1.3, ease: "power2.inOut", overwrite: true, onComplete: done });
      }
    });
    if (changed) lenis.resize();
    return changed;
  };

  const settle = () => {
    // Máy chậm có thể ngắt quãng giữa lúc đang cuộn: chờ dừng hẳn mới gập
    if (lenis.isScrolling === "smooth" || performance.now() < busyUntil) {
      timer = setTimeout(settle, SETTLE);
      return;
    }
    const folded = fold();
    if (unfold() || folded) ScrollTrigger.refresh();
  };
  const onScroll = () => {
    clearTimeout(timer);
    timer = setTimeout(settle, SETTLE);
    // Đổi hướng lên giữa chừng: gập ngay, không đợi dừng
    if (lenis.isScrolling === "smooth" && lenis.direction < 0 && performance.now() > busyUntil && fold()) ScrollTrigger.refresh();
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  return {
    /** Gọi trước khi cuộn tự động tới một mục, để quãng đường đi lên không qua phần đã xem. */
    prepare: (target: Element | null, seconds: number) => {
      if (fold(target)) ScrollTrigger.refresh();
      busyUntil = performance.now() + seconds * 1000;
    },
    stop: () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    },
  };
}
