import Link from "next/link";
import { ArrowIcon, GiftIcon } from "@/components/icons";
import { Photo, type PhotoName } from "@/components/ui/Photo";
import { bySlug, vnd } from "@/data/products";
import { site } from "@/data/site";

const combos = ["combo-american-standard-loven", "combo-toto", "combo-inax"].map((s) => bySlug(s)!);
const inax: PhotoName[] = ["bath/ac-969vn", "bath/bfv-1403s", "bath/l-289v", "bath/lfv-1112s", "bath/guong-50x70", "bath/cfv-102a"];

/** Giá và quà lấy đúng từ poster khuyến mãi của Thể Oanh. */
export function Promo() {
  return (
    <section id="khuyen-mai" className="gutter bg-blue py-18 text-white wide:py-32">
      <div className="flex flex-col gap-5 wide:flex-row wide:items-end wide:justify-between">
        <h2 data-split className="display max-w-[16ch] text-title">Trọn phòng tắm, một giá đã giảm</h2>
        <p className="max-w-[44ch] text-white/90">
          Gọi <a href={`tel:${site.phone}`} className="font-semibold whitespace-nowrap underline underline-offset-4">{site.phoneDisplay}</a> để hỏi thời hạn ưu đãi và số bộ còn lại trước khi qua.
        </p>
      </div>

      <ul data-rise="children" className="mt-10 grid gap-5 wide:mt-16 wide:grid-cols-2">
        {combos.map((p, i) => (
          <li key={p.slug} className="wide:first:col-span-2">
            <Link href={`/san-pham/${p.slug}`} className={`group flex h-full flex-col overflow-clip rounded-2xl bg-white text-ink ${i ? "" : "wide:grid wide:grid-cols-[1.45fr_1fr]"}`}>
              <div className={`relative overflow-clip bg-white ${i ? "aspect-[1.13]" : "aspect-[1.36]"}`}>
                {p.slug === "combo-inax" ? (
                  <div className="grid h-full grid-cols-3 grid-rows-2 gap-px bg-line">
                    {inax.map((n) => <div key={n} className="relative bg-white"><Photo name={n} alt="" sizes="15vw" fit="contain" className="p-3" /></div>)}
                  </div>
                ) : (
                  <Photo name={p.image} alt={p.name} sizes={i ? "(min-width: 1024px) 44vw, 92vw" : "(min-width: 1024px) 53vw, 92vw"} className="transition-transform duration-700 ease-out-soft group-hover:scale-104" />
                )}
              </div>
              <div className={`flex flex-1 flex-col p-6 ${i ? "wide:p-8" : "wide:p-12"}`}>
                <h3 className={`display ${i ? "text-head" : "text-title"}`}>{p.name}</h3>
                <p className="mt-1.5 text-soft">{p.brief}</p>
                <p className="mt-auto flex items-center gap-3 pt-6">
                  <span className="display rounded-lg bg-gold px-2.5 py-0.5 text-lg">-{Math.round((1 - p.price! / p.oldPrice!) * 100)}%</span>
                  <s className="text-soft">{vnd(p.oldPrice!)}</s>
                </p>
                <p className={`display text-blue ${i ? "text-[clamp(1.85rem,1.2rem+1.7vw,2.8rem)]" : "text-[clamp(1.85rem,1rem+2.9vw,4rem)]"}`}>{vnd(p.price!)}</p>
                <p className="mt-3 flex min-h-12 items-start gap-2.5 border-t border-line pt-3 text-[0.9375rem]">
                  {p.gift ? <><GiftIcon className="mt-0.5 size-5 shrink-0 text-blue" />Tặng {p.gift}</> : <>Tiết kiệm {vnd(p.oldPrice! - p.price!)}</>}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-5 grid gap-5 wide:grid-cols-[1.25fr_1fr]">
        <Link href="/danh-muc/thiet-bi-bep" data-lay className="group relative isolate flex min-h-80 items-end overflow-clip rounded-2xl p-6 wide:min-h-[26rem] wide:p-9">
          <Photo name="promo/grandx" alt="Bộ thiết bị bếp đen Grand X" sizes="(min-width: 1024px) 52vw, 92vw" className="-z-20 transition-transform duration-700 ease-out-soft group-hover:scale-104" />
          <span className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(5_8_24/0.92),rgb(5_8_24/0.2)_70%)]" />
          <span className="block">
            <span className="block font-semibold">Combo Black Grand X, giảm tới</span>
            <span className="display block text-[clamp(4rem,2rem+7vw,9rem)] leading-none text-gold">45%</span>
            <span className="mt-3 flex items-center gap-2">Máy rửa bát, bếp từ, hút mùi, chậu, vòi <ArrowIcon className="size-5 shrink-0" /></span>
          </span>
        </Link>
        <Link href="/danh-muc/gach-op-lat?kho=40%C3%9780" data-lay className="group relative isolate flex min-h-80 items-end overflow-clip rounded-2xl bg-white p-6 text-ink wide:min-h-[26rem] wide:p-9">
          <span aria-hidden="true" className="absolute inset-0 -z-10 grid grid-cols-2 grid-rows-2 gap-0.5 bg-line">
            {(["tiles/21a4803013", "tiles/21a4803014", "tiles/21a4803426", "tiles/21a4803427"] as const).map((n) => <span key={n} className="relative overflow-clip"><Photo name={n} alt="" sizes="22vw" className="transition-transform duration-700 ease-out-soft group-hover:scale-108" /></span>)}
          </span>
          <span className="block rounded-xl bg-white p-5 wide:p-6">
            <span className="block font-semibold">Gạch Amygres 40 × 80, giảm tới</span>
            <span className="display block text-[clamp(3.4rem,2rem+4.6vw,6.6rem)] leading-none text-blue">33%</span>
            <span className="mt-2 flex items-center gap-2">Giá niêm yết 360.000 đ <ArrowIcon className="size-5 shrink-0" /></span>
          </span>
        </Link>
      </div>
    </section>
  );
}
