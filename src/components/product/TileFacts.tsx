import imageLoader from "@/lib/image-loader";
import type { Product } from "@/data/products";

const m2 = (v: number) => v.toLocaleString("vi-VN", { maximumFractionDigits: 2 });

/** Hai câu hỏi khách hay hỏi nhất về gạch: to cỡ nào ngoài đời, và lát kín sàn trông ra sao. */
export function TileFacts({ product: p }: { product: Product }) {
  const { w, h } = p.tile!;
  const [x, y] = p.tile!.face;
  const photo = imageLoader({ src: p.image, width: 828 });
  return (
    <section className="gutter bg-mist py-16 wide:py-24">
      <div className="grid gap-12 wide:grid-cols-[1fr_1.5fr] wide:gap-[5vw]">
        <div>
          <h2 className="display text-title">To cỡ nào?</h2>
          <p className="mt-3 text-soft">Đặt cạnh cửa phòng 80 × 210 cm. Một mét vuông cần khoảng {m2(10000 / (w * h))} viên, chưa tính hao hụt khi cắt.</p>
          <svg viewBox="0 -222 290 232" role="img" aria-label={`Viên gạch ${w} × ${h} cm đặt cạnh cửa cao 210 cm`} className="mt-7 w-full max-w-md">
            <path d="M0 0H290" stroke="#0d1433" strokeWidth={1.5} />
            <g fill="none" stroke="#0d1433" strokeWidth={1.8}><rect x={10} y={-210} width={80} height={210} fill="#fff" /><rect x={22} y={-196} width={56} height={84} /><rect x={22} y={-98} width={56} height={84} /><circle cx={81} cy={-102} r={2.6} fill="#0d1433" /></g>
            <image href={photo} x={125} y={-y} width={x} height={y} preserveAspectRatio="none" />
            <rect x={125} y={-y} width={x} height={y} fill="none" stroke="#0d1433" strokeWidth={1} />
            <text x={125 + x / 2} y={-y - 8} textAnchor="middle" fontSize={13} fontWeight={600} fill="#0d1433">{x} cm</text>
            <text x={125 + x + 7} y={-y / 2 + 4} fontSize={13} fontWeight={600} fill="#0d1433">{y} cm</text>
          </svg>
        </div>
        <div>
          <h2 className="display text-title">Lát kín sàn</h2>
          <p className="mt-3 text-soft">Mô phỏng từ ảnh một viên. Gạch thật có nhiều mặt vân nên sàn sẽ tự nhiên hơn.</p>
          <div role="img" aria-label={`Sàn lát kín ${p.name}`} className="floor relative mt-7 h-72 rounded-2xl bg-[linear-gradient(#fff,#e4e8f3)] wide:h-[25rem]">
            <div style={{ backgroundColor: "#c9cdd8", backgroundImage: `linear-gradient(90deg,rgb(60 66 90/.45) 1.5px,transparent 1.5px),linear-gradient(rgb(60 66 90/.45) 1.5px,transparent 1.5px),url(${photo})`, backgroundSize: `${x * 2.3}px ${y * 2.3}px` }} />
          </div>
        </div>
      </div>
    </section>
  );
}
