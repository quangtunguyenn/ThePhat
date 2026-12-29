"use client";

import { useRef, useState } from "react";
import { UploadIcon } from "@/components/icons";
import { Agree } from "@/components/ui/Agree";
import { Photo } from "@/components/ui/Photo";
import { Select } from "@/components/ui/Select";
import { useMotion, WIDE } from "@/lib/motion";
import { pinOnce } from "@/lib/one-way";
import { useNear } from "@/lib/use-near";

const COLS = 10;
const ROWS = 5;
const cells = Array.from({ length: COLS * ROWS }, (_, i) => ({ c: i % COLS, r: Math.floor(i / COLS) }));

const steps = [
  { name: "Gửi bản vẽ hoặc số đo", line: "Ảnh chụp bản vẽ, file, hay chỉ chiều dài và chiều rộng phòng đều được." },
  { name: "Xếp gạch lên mặt bằng", line: "Mẫu gạch bạn chọn được xếp thử từng viên, tính cả viền và chỗ cắt." },
  { name: "Duyệt phối cảnh rồi mới lát", line: "Bạn xem căn phòng hoàn thiện trước, ưng rồi mới đặt gạch." },
];

/* Nét mặt bằng can theo bản thiết kế ốp lát mẫu của khách (khung 1000 × 482) */
const walls = ["M36 6H372V412H36Z", "M372 6V412", "M372 412H568M568 6V412", "M640 6V200", "M568 200H908", "M568 200V412H908V6H372", "M908 6H996V412H908"];
const detail = ["M95 92H356V396H95Z", "M146 143H306V352H146Z", "M168 130H305V282H266V190H168Z", "M188 196H259V286H188Z", "M154 304H202V352H154ZM240 304H288V352H240Z", "M382 66H434V215H382Z", "M382 85H434M382 104H434M382 123H434M382 142H434M382 161H434M382 180H434M382 199H434", "M420 275a46 46 0 1 0 92 0a46 46 0 1 0 -92 0M443 275a23 23 0 1 0 46 0a23 23 0 1 0 -46 0", "M583 218H868V376H583Z", "M673 268H780V310H673Z", "M680 246H708V268M714 246H742V268M748 246H776V268M680 332H708V310M714 332H742V310M748 332H776V310", "M672 58H870V92H672Z", "M730 113H817V150H730Z", "M430 412V436A36 36 0 0 0 466 404A36 36 0 0 0 502 436V412", "M418 448H512V474H418Z"];

export function Design3D() {
  const root = useRef<HTMLElement>(null);
  const near = useNear(root);
  useMotion(({ gsap }) => {
    const mm = gsap.matchMedia();
    mm.add(WIDE, () => {
      const q = gsap.utils.selector(root);
      const track = q(".track")[0] as HTMLElement;
      const text = q(".step");
      const strokes = q(".blue path");
      gsap.set(text.slice(1), { autoAlpha: 0, y: 26 });
      gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q(".room-in"), { autoAlpha: 0 });
      const swap = (i: number, at: number) =>
        tl.to(text[i - 1], { autoAlpha: 0, y: -22, duration: 0.25 }, at).to(text[i], { autoAlpha: 1, y: 0, duration: 0.35 }, at + 0.2).to(q(".bar"), { scaleX: (i + 1) / 3, duration: 0.5 }, at);
      const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: track, start: "top top", end: "bottom bottom", scrub: 0.6 } });
      // 1. Bản vẽ nằm nghiêng, từng nét được kéo ra
      tl.fromTo(q(".plan"), { rotateX: 54, rotateZ: -24, scale: 0.82, y: 30 }, { rotateX: 48, rotateZ: -18, scale: 0.88, y: 10, duration: 1.1 }, 0)
        .to(strokes, { strokeDashoffset: 0, duration: 0.55, stagger: 0.028 }, 0.05);
      // 2. Gạch rơi xuống đúng ô, mặt bằng ngả dần về nhìn thẳng
      swap(1, 1.15);
      tl.fromTo(q(".plan-cell"), { z: 420, opacity: 0, rotateX: -50 }, { z: 0, opacity: 1, rotateX: 0, duration: 0.42, ease: "power2.out", stagger: { grid: [ROWS, COLS], from: "start", amount: 0.85 } }, 1.2)
        .to(q(".plan"), { rotateX: 0, rotateZ: 0, scale: 1, y: 0, duration: 1.05, ease: "power2.inOut" }, 1.75)
        .to({}, { duration: 0.25 });
      // 3. Phòng khách trên mặt bằng mở rộng thành căn phòng thật
      const at = tl.duration();
      swap(2, at);
      tl.set(q(".room-in"), { autoAlpha: 1 }, at)
        .fromTo(q(".room-in"), { clipPath: "inset(18% 64.5% 18% 9.5% round 4px)" }, { clipPath: "inset(0% 0% 0% 0% round 20px)", duration: 0.85, ease: "power2.inOut" }, at)
        .fromTo(q(".room-in img"), { scale: 1.35 }, { scale: 1, duration: 0.95, ease: "power2.out" }, at)
        .to({}, { duration: 0.4 });
      return pinOnce({ track, timeline: tl, trigger: tl.scrollTrigger! }).release;
    });
    return () => mm.revert();
  }, root);

  return (
    <section ref={root} className="bg-navy text-white">
      <div className="track hidden h-[380svh] wide:block">
        <div className="gutter sticky top-0 grid h-svh grid-cols-[minmax(19rem,25vw)_1fr] items-center gap-[4vw] overflow-clip pt-(--nav-h)">
          <div>
            <h2 className="display text-title">Thấy căn nhà trước khi lát viên đầu tiên</h2>
            <div className="mt-9 h-0.5 bg-white/25"><div className="bar h-full origin-left scale-x-[0.333] bg-gold" /></div>
            <ol className="mt-7 grid min-h-44">
              {steps.map((s) => (
                <li key={s.name} className="step [grid-area:1/1]">
                  <h3 className="display text-head text-gold">{s.name}</h3>
                  <p className="mt-2 text-lead text-white/90">{s.line}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="plan-stage relative">
            <div className="plan relative aspect-[1326/640]">
              <Blueprint className="blue absolute inset-0 size-full" />
              {cells.map(({ c, r }) => (
                <div key={`${c}-${r}`} className="plan-cell" style={{ left: `${(c * 100) / COLS}%`, top: `${(r * 100) / ROWS}%`, width: `calc(${100 / COLS}% + 0.5px)`, height: `calc(${100 / ROWS}% + 0.5px)`, backgroundImage: near ? "url(/images/rooms/plan-1920.avif)" : undefined, backgroundSize: `${COLS * 100}% ${ROWS * 100}%`, backgroundPosition: `${(c * 100) / (COLS - 1)}% ${(r * 100) / (ROWS - 1)}%` }} />
              ))}
            </div>
            <div className="room-in absolute inset-x-0 -inset-y-[9%] overflow-clip">
              <Photo name="rooms/pearl-hall" alt="Phối cảnh phòng khách tân cổ điển lát gạch sáng màu có viền" sizes="66vw" focus="50% 70%" />
            </div>
          </div>
        </div>
      </div>

      <div className="gutter py-16 wide:hidden">
        <h2 className="display text-title">Thấy căn nhà trước khi lát viên đầu tiên</h2>
        <ol className="mt-8 grid gap-9">
          {steps.map((s, i) => (
            <li key={s.name}>
              <div className={`relative overflow-clip rounded-xl ${i === 2 ? "aspect-[4/3]" : "aspect-[1326/640]"}`}>
                {i === 0 && <Blueprint className="size-full" />}
                {i === 1 && <Photo name="rooms/plan" alt="Mặt bằng đã xếp gạch và viền" sizes="92vw" />}
                {i === 2 && <Photo name="rooms/pearl-hall" alt="Phối cảnh phòng khách lát gạch sáng màu có viền" sizes="92vw" />}
              </div>
              <h3 className="display mt-4 text-head text-gold">{s.name}</h3>
              <p className="mt-1.5 text-white/90">{s.line}</p>
            </li>
          ))}
        </ol>
      </div>

      <DesignForm />
    </section>
  );
}

function Blueprint({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1000 482" role="img" aria-label="Bản vẽ mặt bằng tầng trệt" fill="none" stroke="#fff" className={className}>
      <g strokeWidth={5}>{walls.map((d) => <path key={d} pathLength={1} d={d} />)}</g>
      <g strokeWidth={1.6} stroke="#b9c7ff">{detail.map((d) => <path key={d} pathLength={1} d={d} />)}</g>
    </svg>
  );
}

function DesignForm() {
  const [file, setFile] = useState("");
  const [size, setSize] = useState({ d: "", r: "" });
  const area = Number(size.d.replace(",", ".")) * Number(size.r.replace(",", "."));
  return (
    <div id="thiet-ke-3d" className="gutter pb-18 wide:pt-16 wide:pb-32">
      <div className="grid gap-9 rounded-3xl bg-white p-6 text-ink sm:p-9 wide:grid-cols-[1fr_1.5fr] wide:gap-[5vw] wide:p-14">
        <div>
          <h2 data-split className="display text-title">Gửi <span className="whitespace-nowrap">số đo,</span> nhận <span className="whitespace-nowrap">thiết kế</span> 3D</h2>
          <p className="mt-4 max-w-[42ch] text-lead text-soft">Miễn phí. Chưa có bản vẽ thì ghi chiều dài, chiều rộng là đủ để bắt đầu.</p>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <label className="field-label">Tên của bạn<input name="ten" autoComplete="name" className="field" /></label>
          <label className="field-label">SĐT hoặc Zalo<input name="sdt" type="tel" autoComplete="tel" className="field" /></label>
          <Select name="phong" label="Cần thiết kế phòng nào" options={["Cả nhà", "Phòng khách", "Phòng bếp", "Phòng ngủ", "Phòng tắm", "Sân, ban công"]} />
          <div className="grid grid-cols-2 gap-3">
            <label className="field-label">Dài (m)<input name="dai" inputMode="decimal" placeholder="5,2" value={size.d} onChange={(e) => setSize({ ...size, d: e.target.value })} className="field" /></label>
            <label className="field-label">Rộng (m)<input name="rong" inputMode="decimal" placeholder="4" value={size.r} onChange={(e) => setSize({ ...size, r: e.target.value })} className="field" /></label>
          </div>
          {area > 0 && <p aria-live="polite" className="-mt-2 text-soft sm:col-span-2">Diện tích sàn khoảng {area.toLocaleString("vi-VN", { maximumFractionDigits: 1 })} m².</p>}
          <label className="field-label sm:col-span-2">
            Bản vẽ hoặc ảnh phòng, nếu có
            <span className="mt-1.5 flex min-h-20 items-center gap-4 rounded-[0.7rem] border border-dashed border-[#8d98b8] px-5 font-normal transition-colors focus-within:border-blue hover:border-blue hover:bg-mist">
              <UploadIcon className="size-7 shrink-0 text-blue" />
              <span className="min-w-0 truncate">{file || "Chọn ảnh hoặc file PDF"}</span>
              <input type="file" name="ban-ve" accept="image/*,.pdf,.dwg" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} className="sr-only" />
            </span>
          </label>
          <Agree submit="Gửi yêu cầu thiết kế 3D" />
        </form>
      </div>
    </div>
  );
}
