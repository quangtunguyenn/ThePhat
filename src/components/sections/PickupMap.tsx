"use client";

/* eslint-disable @next/next/no-img-element -- nền bản đồ là SVG tĩnh */
import { useEffect, useRef, useState } from "react";
import { CarIcon } from "@/components/icons";
import { Photo } from "@/components/ui/Photo";
import map from "@/data/pickup.json";
import { useMotion, WIDE } from "@/lib/motion";

const { width: W, height: H, radius, branches, places } = map;
const spot = ([x, y]: number[]) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%` });
/** Nhãn nằm phía nào của điểm để không đè lên tuyến xe và nhãn khác. */
const above = "bottom-2.5 left-1/2 -translate-x-1/2";
const middle = "top-1/2 -translate-y-1/2";
const side: Record<string, string> = {
  "Chương Mỹ": `right-3 ${middle}`,
  "Thanh Oai": `right-3 ${middle}`,
  "Thường Tín": above,
  "Ứng Hòa": "bottom-2.5 -left-3",
  "Phú Xuyên": "top-2.5 left-1/2 -translate-x-1/2",
  "Chùa Hương": `left-3 ${middle}`,
};
const shops = [
  { photo: "showroom/cua-kinh-dao", place: "right-2.5 -top-7 flex-row-reverse" },
  { photo: "showroom/cua-te-tieu", place: "right-2.5 -top-3 flex-row-reverse" },
] as const;

/** Bản đồ thật (OpenStreetMap) tô theo màu biển hiệu. Tuyến xe chạy theo đường thật từ điểm đón về cơ sở gần hơn. */
export function PickupMap() {
  const root = useRef<HTMLDivElement>(null);
  const van = useRef<HTMLDivElement>(null);
  const line = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(0);
  const [picked, setPicked] = useState(false);
  const place = places[active];

  useMotion(({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ scrollTrigger: { trigger: root.current, start: "top 65%", once: true } })
        .from(q(".zone"), { attr: { r: 0 }, duration: 1.2, ease: "power3.out" })
        .from(q(".pin"), { scale: 0, opacity: 0, duration: 0.5, ease: "back.out(1.8)", stagger: 0.07 }, 0.45);
    });
    return () => mm.revert();
  }, root);

  // Xe đi đón rồi chở khách về showroom. Khách chưa chọn thì sau mỗi chuyến đổi một nơi.
  useEffect(() => {
    const path = line.current!;
    const car = van.current!;
    const length = path.getTotalLength();
    const trip = 1600 + places[active].km * 70;
    const wait = 900;
    let start = 0;
    let frame = 0;
    let seen = false;
    const put = (t: number) => Object.assign(car.style, spot(((p) => [p.x, p.y])(path.getPointAtLength(length * t))));
    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    const tick = (now: number) => {
      start ||= now + wait;
      const t = now - start;
      if (t > 2 * (trip + wait)) {
        if (!picked) return setActive((active + 1) % places.length);
        start = now;
      }
      // Tuyến vẽ từ điểm đón về showroom, nên lượt đi chạy ngược
      put(ease(Math.max(0, Math.min(1, t < trip + wait ? 1 - t / trip : (t - trip - wait) / trip))));
      if (seen) frame = requestAnimationFrame(tick);
    };
    put(1);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      cancelAnimationFrame(frame);
      start = 0;
      if (seen) frame = requestAnimationFrame(tick);
    });
    io.observe(root.current!);
    return () => {
      seen = false;
      cancelAnimationFrame(frame);
      io.disconnect();
    };
  }, [active, picked]);

  return (
    <div ref={root} className="contents">
      <div className="relative aspect-[1/1.02] overflow-clip sm:aspect-[1300/780] min-[1280px]:absolute min-[1280px]:inset-0 min-[1280px]:aspect-auto">
        <div className="absolute inset-y-0 left-1/2 aspect-[1300/780] h-full -translate-x-[30.77%] sm:left-0 sm:translate-x-0 min-[1280px]:[mask-image:linear-gradient(90deg,#000_78%,transparent)]">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="absolute inset-0 size-full">
            {branches.map((b) => <circle key={b.name} className="zone" cx={b.at[0]} cy={b.at[1]} r={radius} fill="none" stroke="#1a3fd9" strokeWidth={5} />)}
            {branches.map((b) => <circle key={b.name} className="zone" cx={b.at[0]} cy={b.at[1]} r={radius} fill="#fff" />)}
          </svg>
          <img src="/images/ban-do.svg" alt="" width={W} height={H} loading="lazy" decoding="async" className="absolute inset-0 size-full" />
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Vùng xe đón 30 km quanh hai cơ sở, gồm ${places.map((p) => p.name).join(", ")}`} className="absolute inset-0 size-full" fill="none" strokeLinejoin="round" strokeLinecap="round">
            {places.map((p) => <path key={p.name} d={p.route} stroke="#7f97e8" strokeWidth={2.6} strokeDasharray="1 6" />)}
            <path key={place.name} ref={line} d={place.route} stroke="#1a3fd9" strokeWidth={6} className="trip" />
          </svg>
          <span className="pin absolute -translate-1/2 rounded-full bg-blue px-3 py-0.5 text-sm font-semibold text-white" style={spot([branches[1].at[0] + radius * 0.9, branches[1].at[1] + radius * 0.436])}>30 km</span>
          {places.map((p, i) => (
            <div key={p.name} className="pin absolute size-0" style={spot(p.at)}>
              <button type="button" aria-pressed={i === active} onClick={() => { setPicked(true); setActive(i); }} className={`absolute flex min-h-8 items-center rounded-lg px-2.5 text-[0.8125rem] font-semibold whitespace-nowrap shadow-[0_3px_12px_rgb(11_22_80/0.16)] transition-colors before:absolute before:-inset-1.5 sm:text-[0.9375rem] ${side[p.name]} ${i === active ? "z-10 bg-blue text-white" : "bg-white text-ink hover:text-blue"}`}>{p.name}</button>
              <i className={`absolute size-3 -translate-1/2 rounded-full border-3 bg-white ${i === active ? "border-blue" : "border-ink"}`} />
            </div>
          ))}
          {branches.map((b, i) => (
            <div key={b.name} className="pin absolute z-10 size-0" style={spot(b.at)}>
              <div className={`absolute flex items-center gap-2 rounded-xl bg-gold p-1 pl-2.5 shadow-[0_5px_18px_rgb(11_22_80/0.28)] ${shops[i].place}`}>
                <span className="relative hidden h-9 w-14 overflow-clip rounded-lg sm:block"><Photo name={shops[i].photo} alt="" sizes="7rem" /></span>
                <span className="pr-1.5 text-[0.8125rem] leading-6 font-bold whitespace-nowrap text-ink sm:pr-0 sm:text-[0.9375rem]">{b.name}</span>
              </div>
              <i className="absolute size-4 -translate-1/2 rounded-full border-4 border-gold bg-ink" />
            </div>
          ))}
          <div ref={van} aria-hidden="true" className="pin absolute z-20 size-0">
            <span className="absolute grid size-9 -translate-1/2 place-items-center rounded-full bg-blue text-white ring-3 ring-white sm:size-11"><CarIcon className="size-5 sm:size-6" /></span>
          </div>
        </div>
      </div>
      <div className="bg-navy px-5 py-4 text-white min-[1280px]:absolute min-[1280px]:bottom-6 min-[1280px]:left-6 min-[1280px]:w-72 min-[1280px]:rounded-2xl min-[1280px]:p-5">
        <p className="font-semibold">{place.name} về {place.to}</p>
        <p className="display mt-1 text-[1.75rem] text-gold-soft">{place.km} km, {place.minutes} phút</p>
        <p className="mt-1 text-sm text-white/80">Đường xe chạy, ước tính lúc vắng. Chạm vào tên trên bản đồ để xem nơi khác.</p>
      </div>
      <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer" className="absolute top-2 left-3 text-xs text-soft">© OpenStreetMap</a>
    </div>
  );
}
