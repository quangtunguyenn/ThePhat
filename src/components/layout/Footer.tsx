import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/data/products";
import { branches, site } from "@/data/site";

const services = [
  { label: "Thiết kế 3D miễn phí", href: "/#thiet-ke-3d" },
  { label: "Xe đưa đón 30 km", href: "/#xe-dua-don" },
  { label: "Khuyến mãi", href: "/#khuyen-mai" },
  { label: "Bản đồ hai cơ sở", href: "/#co-so" },
];
const item = "inline-flex min-h-11 items-center leading-snug text-white/85 transition-colors hover:text-gold-soft";

export function Footer() {
  return (
    <footer className="gutter bg-navy pt-16 pb-24 text-white wide:pt-24 wide:pb-10">
      <p className="display text-[clamp(2.2rem,6.4vw,7.6rem)] leading-[1.12] text-white">
        <span className="inline-block">Vững niềm tin</span> <span className="inline-block text-gold">Xây tổ ấm</span>
      </p>
      <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/20 pt-12 sm:gap-x-12 wide:grid-cols-[1.25fr_0.8fr_0.95fr_1.6fr]">
        <div className="col-span-2 wide:col-span-1">
          <Logo slogan={false} />
          <p className="mt-5 max-w-[34ch] text-white/80">Showroom gạch ốp lát, thiết bị vệ sinh, thiết bị bếp và đèn trang trí tại Mỹ Đức, Hà Nội.</p>
          <p className="mt-2 flex flex-wrap gap-x-6"><Link href="/#ve-chung-toi" className={item}>Về chúng tôi</Link><Link href="/#vi-sao" className={item}>Vì sao chọn Thể Oanh</Link></p>
          <a href={`tel:${site.phone}`} className="display mt-3 inline-block text-[1.7rem] text-gold">{site.phoneDisplay}</a>
        </div>
        <nav aria-label="Sản phẩm">
          <h2 className="font-semibold">Sản phẩm</h2>
          <ul className="mt-2">{categories.map((c) => <li key={c.id}><Link href={`/danh-muc/${c.id}`} className={item}>{c.name}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Dịch vụ">
          <h2 className="font-semibold">Dịch vụ</h2>
          <ul className="mt-2">{services.map((s) => <li key={s.href}><Link href={s.href} className={item}>{s.label}</Link></li>)}</ul>
        </nav>
        <div className="col-span-2 grid gap-6 sm:grid-cols-2 wide:col-span-1 wide:grid-cols-1">
          {branches.map((b) => (
            <div key={b.id}>
              <h2 className="font-semibold">{b.name}</h2>
              <p className="mt-1.5 text-white/80">{b.address}</p>
              <a href={`tel:${b.phone}`} className={item}>{b.phoneDisplay}</a>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-12 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-white/20 pt-6 text-sm text-white/75">
        <span>© 2026 {site.name}</span>
        <a href={site.facebook} target="_blank" rel="noreferrer" className="hover:text-gold-soft">facebook.com/theoanhvlxd</a>
      </p>
    </footer>
  );
}
