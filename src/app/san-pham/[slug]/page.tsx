import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowIcon, GiftIcon } from "@/components/icons";
import { Gallery } from "@/components/product/Gallery";
import { Price, ProductCard } from "@/components/product/ProductCard";
import { TileFacts } from "@/components/product/TileFacts";
import { bySlug, categories, inCategory, products, vnd } from "@/data/products";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? { title: p.name, description: `${p.name}. ${p.brief}. ${p.intro}`, alternates: { canonical: `/san-pham/${p.slug}` } } : {};
}

export default async function ProductPage({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const category = categories.find((c) => c.id === p.category)!;
  // Gần nhất trước: cùng tông và khổ với gạch, cùng nhóm với thiết bị
  const score = (x: typeof p) => (x.group === p.group ? 1 : 0) + (p.tile && x.tile ? (x.tile.tone === p.tile.tone ? 2 : 0) + (x.tile.size === p.tile.size ? 1 : 0) : 0);
  const related = inCategory(p.category).filter((x) => x.slug !== p.slug).sort((a, b) => score(b) - score(a)).slice(0, 4);
  return (
    <div className="pt-(--nav-h)">
      <nav aria-label="Đường dẫn" className="gutter flex flex-wrap items-center gap-x-2 pt-5 text-sm text-soft">
        <Link href="/" className="py-2 hover:text-blue">Trang chủ</Link><span aria-hidden="true">/</span>
        <Link href={`/danh-muc/${category.id}`} className="py-2 hover:text-blue">{category.name}</Link>
      </nav>
      <div className="gutter grid gap-9 pt-3 pb-16 wide:grid-cols-[1.15fr_1fr] wide:gap-[4.5vw] wide:pb-24">
        <Gallery product={p} />
        <div className="wide:py-4">
          <h1 className="display text-[clamp(1.9rem,1.5rem+1.7vw,3.1rem)]">{p.name}</h1>
          <p className="mt-3 max-w-[52ch] text-lead text-soft">{p.intro}</p>
          <div className="mt-5"><Price p={p} big /></div>
          {p.gift && <p className="mt-3 flex items-start gap-2.5 font-medium"><GiftIcon className="mt-0.5 size-5 shrink-0 text-blue" />Tặng {p.gift}</p>}
          {p.tile && <p className="mt-2 text-soft">Khoảng {vnd(Math.round((p.price * p.tile.w * p.tile.h) / 1e4 / 1e3) * 1e3)} một viên {p.tile.size} cm.</p>}
          {p.brand === "Grand X" && <p className="mt-2 text-soft">Giá niêm yết của hãng. Hỏi showroom mức giảm trong chương trình Combo Black.</p>}
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a href={`tel:${site.phone}`} className="btn">Gọi đặt hàng {site.phoneDisplay}</a>
            <a href={site.zalo} target="_blank" rel="noreferrer" className="btn btn-line text-blue hover:bg-mist">Nhắn Zalo</a>
          </div>
          <table className="mt-8 w-full border-t-2 border-ink text-left">
            <caption className="sr-only">Thông số {p.name}</caption>
            <tbody>
              {p.specs.map(([k, v]) => (
                <tr key={k} className="border-b border-line align-top"><th scope="row" className="w-[42%] py-3 pr-4 font-normal text-soft">{k}</th><td className="py-3 font-medium">{v}</td></tr>
              ))}
            </tbody>
          </table>
          {p.tile && <Link href="/#thiet-ke-3d" className="link mt-4">Gửi số đo, nhận thiết kế 3D với mẫu này <ArrowIcon className="size-5 shrink-0" /></Link>}
        </div>
      </div>
      {p.tile && <TileFacts product={p} />}
      <section className="gutter py-16 wide:py-24">
        <h2 className="display text-title">{p.tile ? "Mẫu gần giống" : "Xem thêm"}</h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 wide:grid-cols-4 wide:gap-x-6">{related.map((r) => <li key={r.slug}><ProductCard p={r} /></li>)}</ul>
      </section>
    </div>
  );
}
