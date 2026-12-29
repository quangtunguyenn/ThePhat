import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { LoopVideo } from "@/components/ui/LoopVideo";

const rows = [
  { name: "Xe đưa đón đến showroom", term: "Đưa đón khách trong bán kính 30 km.", href: "/#xe-dua-don", cta: "Đăng ký xe" },
  { name: "Thiết kế ốp lát 3D", term: "Theo bản vẽ hoặc chỉ cần số đo phòng.", href: "/#thiet-ke-3d", cta: "Gửi số đo" },
  { name: "Vận chuyển tới chân công trình", term: "Gạch và thiết bị giao tận nơi thợ đang làm.", href: "/#co-so", cta: "Gọi showroom" },
];

/** Trình bày như một tờ báo giá: hạng mục, điều kiện, thành tiền bằng 0. */
export function Free() {
  return (
    <section className="gutter bg-white py-18 wide:py-32">
      <div className="grid gap-12 wide:grid-cols-[1.25fr_1fr] wide:items-center wide:gap-[5vw]">
        <div>
          <h2 data-split className="display max-w-[17ch] text-title">Ba khoản này trong báo giá luôn bằng 0</h2>
          <ul data-rise="children" className="mt-9 border-t-2 border-ink wide:mt-12">
            {rows.map((r) => (
              <li key={r.name} className="border-b border-line">
                <Link href={r.href} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 py-6 wide:py-7">
                  <span>
                    <span className="display block text-head transition-colors group-hover:text-blue">{r.name}</span>
                    <span className="mt-1 block text-soft">{r.term}</span>
                    <span className="link mt-1">{r.cta} <ArrowIcon className="size-5 group-hover:translate-x-1" /></span>
                  </span>
                  <span className="display text-[clamp(3rem,1.8rem+4.4vw,6.4rem)] leading-none whitespace-nowrap text-blue">0 đ</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <figure>
          <div data-lay className="relative aspect-[4/3] overflow-clip rounded-2xl bg-navy wide:aspect-[4/5]">
            <LoopVideo src="/videos/giao-hang.mp4" label="Xe Thể Oanh giao gạch tới tận công trình" />
          </div>
          <figcaption className="mt-3 text-soft">Một chuyến giao gạch của Thể Oanh, từ xe tải vào tận chân công trình.</figcaption>
        </figure>
      </div>
    </section>
  );
}
