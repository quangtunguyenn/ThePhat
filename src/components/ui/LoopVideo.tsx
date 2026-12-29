"use client";

import { useEffect, useRef } from "react";
import { Photo, type PhotoName } from "./Photo";

/** Video lặp không tiếng: chỉ tải và phát khi lọt vào màn hình, ra khỏi thì dừng. */
export function LoopVideo({ src, poster, label }: { src: string; poster?: PhotoName; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    }, { rootMargin: "15% 0px" });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <>
      {poster && <Photo name={poster} alt="" sizes="(min-width: 1024px) 34vw, 100vw" />}
      <video ref={ref} src={src} muted loop playsInline preload="none" aria-label={label} className="absolute inset-0 size-full object-cover" />
    </>
  );
}
