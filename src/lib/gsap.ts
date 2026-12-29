"use client";

import gsap from "gsap";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 1 });
  // Thanh địa chỉ trên điện thoại ẩn/hiện không làm tính lại toàn bộ hiệu ứng
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Dùng cho onLeave: chạy nốt rồi giữ nguyên, cuộn lên không tua ngược. */
export const keep = (self: ScrollTrigger) => {
  const { animation } = self;
  self.disable(false);
  if (animation) gsap.to(animation, { progress: 1, duration: 0.5, ease: "power2.out" });
};

export { gsap, Flip, Lenis, ScrollTrigger, SplitText, useGSAP };

/**
 * Theo yêu cầu, hiệu ứng LUÔN chạy kể cả khi trình duyệt bật "giảm chuyển động":
 * không thêm prefers-reduced-motion ở bất kỳ đâu trong dự án.
 * Section dùng useMotion trong motion.ts thay vì import file này, để GSAP không nằm trong gói JS đầu.
 */
