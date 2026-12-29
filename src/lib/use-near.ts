"use client";

import { useEffect, useState, type RefObject } from "react";

/** true khi phần tử còn cách màn hình khoảng hai lần cuộn: lúc đó mới tải ảnh nền CSS, vốn không có loading="lazy". */
export function useNear(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      setNear(true);
      io.disconnect();
    }, { rootMargin: "200% 0px" });
    io.observe(ref.current!);
    return () => io.disconnect();
  }, [ref]);
  return near;
}
