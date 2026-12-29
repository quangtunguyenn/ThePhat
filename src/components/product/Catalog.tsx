"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";
import { ArrowIcon } from "@/components/icons";
import { categories, finishes, homePicks, inCategory, tileSizes, tones, type CategoryId, type Product } from "@/data/products";
import { ProductCard } from "./ProductCard";

type Filter = { kho: string; mat: string; tong: string; nhom: string };
const none: Filter = { kho: "", mat: "", tong: "", nhom: "" };
const match = (p: Product, f: Filter) =>
  (!f.kho || p.tile?.size === f.kho) && (!f.mat || p.tile?.finish === f.mat) && (!f.tong || p.tile?.tone === f.tong) && (!f.nhom || p.group === f.nhom);

/** Khi đổi bộ lọc, các thẻ còn lại trượt về chỗ mới như xếp lại gạch trên sàn. */
function useShuffle(key: string) {
  const list = useRef<HTMLUListElement>(null);
  const before = useRef<{ state: Flip.FlipState; kit: typeof import("@/lib/gsap") } | null>(null);
  const capture = async (change: () => void) => {
    const kit = await import("@/lib/gsap");
    if (list.current) before.current = { state: kit.Flip.getState(list.current.children), kit };
    change();
  };
  useLayoutEffect(() => {
    const b = before.current;
    before.current = null;
    if (!b || !list.current) return;
    b.kit.Flip.from(b.state, {
      targets: list.current.children,
      duration: 0.55,
      ease: "power3.inOut",
      stagger: 0.012,
      onEnter: (els) => b.kit.gsap.fromTo(els, { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.12, clearProps: "opacity,transform" }),
      onComplete: () => b.kit.ScrollTrigger.refresh(),
    });
  }, [key]);
  return { list, capture };
}

type Option = { id: string; name: string; count: number; icon?: React.ReactNode };

/** Một tiêu chí là một hàng: nhãn bên trái, màn rộng nằm trên một dòng, màn hẹp xếp lưới hai cột để thấy đủ mọi lựa chọn. */
function Row({ label, value, options, onPick }: { label: string; value: string; options: Option[]; onPick: (id: string) => void }) {
  return (
    <div role="group" aria-label={label} className="border-line py-3 not-last:border-b wide:grid wide:grid-cols-[8.5rem_1fr] wide:items-center wide:py-3.5">
      <p className="mb-1.5 font-semibold wide:mb-0">{label}</p>
      <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
        {options.map((o) => {
          const on = value === o.id;
          return (
            <button key={o.id} type="button" aria-pressed={on} disabled={!o.count && !on} onClick={() => onPick(on ? "" : o.id)} className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-left leading-tight max-sm:text-[0.9375rem] max-sm:ring-1 max-sm:ring-line max-sm:ring-inset sm:gap-2.5 sm:px-3.5 sm:whitespace-nowrap ${options.length % 2 ? "max-sm:first:col-span-2" : ""} transition-colors disabled:cursor-default disabled:opacity-35 ${on ? "bg-blue font-medium text-white" : "enabled:hover:bg-mist"}`}>
              {o.icon}
              {o.name}
              {o.id && <span className={`text-sm tabular-nums max-sm:ml-auto ${on ? "text-white/80" : "text-soft"}`}>{o.count}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Hình viên gạch vẽ đúng tỉ lệ giữa các khổ: nhìn là biết 30×60 nhỏ hơn 120×120 bao nhiêu. */
const TileIcon = ({ size }: { size: string }) => {
  const [w, h] = size.split("×").map((n) => Number(n) / 6.4);
  return <svg viewBox="0 0 26 26" aria-hidden="true" className="size-6.5"><rect x={13 - w / 2} y={25.2 - h} width={w} height={h} fill="currentColor" fillOpacity={0.16} stroke="currentColor" strokeWidth={1.3} /></svg>;
};
const surface = { bong: "linear-gradient(135deg,#8fa0c8 0 38%,#fff 46% 56%,#8fa0c8 64%)", mo: "#a9b3cc", san: "radial-gradient(#5f6b8e 0.8px,transparent 1.1px) 0 0/4px 4px,#b9c1d6" };

function Filters({ category, items, f, set }: { category: CategoryId; items: Product[]; f: Filter; set: (f: Partial<Filter>) => void }) {
  // Đếm theo các tiêu chí còn lại, nên khách biết trước chọn thêm thì còn mấy mẫu
  const options = (key: keyof Filter, list: { id: string; name: string; icon?: React.ReactNode }[]): Option[] =>
    [{ id: "", name: "Tất cả" }, ...list].map((o) => ({ ...o, count: items.filter((p) => match(p, { ...f, [key]: o.id })).length }));
  return (
    <div className="rounded-2xl px-5 py-1.5 ring-1 ring-line ring-inset wide:px-7">
      {category === "gach-op-lat" ? (
        <>
          <Row label="Kích thước" value={f.kho} options={options("kho", tileSizes.map((s) => ({ id: s, name: s, icon: <TileIcon size={s} /> })))} onPick={(kho) => set({ kho })} />
          <Row label="Bề mặt" value={f.mat} options={options("mat", finishes.map((x) => ({ ...x, icon: <i className="size-5 rounded-sm ring-1 ring-ink/20" style={{ background: surface[x.id] }} /> })))} onPick={(mat) => set({ mat })} />
          <Row label="Tông màu" value={f.tong} options={options("tong", tones.map((x) => ({ ...x, icon: <i className="size-5 rounded-sm ring-1 ring-ink/20" style={{ background: x.color }} /> })))} onPick={(tong) => set({ tong })} />
        </>
      ) : (
        <Row label="Loại" value={f.nhom} options={options("nhom", [...new Set(items.map((p) => p.group))].map((g) => ({ id: g, name: g })))} onPick={(nhom) => set({ nhom })} />
      )}
    </div>
  );
}

const grid = "grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 wide:grid-cols-4 wide:gap-x-6 wide:gap-y-12";

/** Danh mục đầy đủ. Bộ lọc nằm trên địa chỉ trang nên gửi link cho người nhà vẫn giữ nguyên lựa chọn. */
export function Catalog({ category }: { category: CategoryId }) {
  const path = usePathname();
  const params = useSearchParams();
  const f = Object.fromEntries(Object.keys(none).map((k) => [k, params.get(k) ?? ""])) as Filter;
  const items = inCategory(category);
  const shown = items.filter((p) => match(p, f));
  const { list, capture } = useShuffle(params.toString());
  const set = (part: Partial<Filter>) => {
    const q = new URLSearchParams(Object.entries({ ...f, ...part }).filter(([, v]) => v));
    capture(() => window.history.replaceState(null, "", q.size ? `${path}?${q}` : path));
  };
  return (
    <>
      <Filters category={category} items={items} f={f} set={set} />
      <div className="mt-5 mb-4 flex min-h-11 flex-wrap items-center gap-x-6">
        <p aria-live="polite" className="font-medium">{shown.length} mẫu</p>
        {shown.length < items.length && <button type="button" onClick={() => set(none)} className="link">Bỏ lọc</button>}
      </div>
      <ul ref={list} className={grid}>{shown.map((p) => <li key={p.slug} data-flip-id={p.slug}><ProductCard p={p} /></li>)}</ul>
      {!shown.length && (
        <div className="rounded-2xl bg-mist p-8 wide:p-12">
          <p className="display text-head">Chưa có mẫu nào khớp cả ba lựa chọn</p>
          <p className="mt-2 max-w-[56ch] text-soft">Trên web chỉ là một phần. Showroom có hơn 1000 mẫu gạch, gọi để hỏi đúng khổ và màu bạn cần.</p>
          <button type="button" onClick={() => set(none)} className="btn btn-blue mt-5">Xem lại tất cả</button>
        </div>
      )}
    </>
  );
}

/** Bản rút gọn trên trang chủ: đổi tab danh mục, mỗi tab tối đa 8 mẫu. */
export function HomeCatalog() {
  const [tab, setTab] = useState<CategoryId>("gach-op-lat");
  const shown = homePicks.filter((p) => p.category === tab).slice(0, 8);
  const { list, capture } = useShuffle(tab);
  const total = inCategory(tab).length;
  return (
    <section id="san-pham" className="gutter bg-mist py-18 wide:py-32">
      <h2 data-split className="display text-title">Xem trước ở nhà, chọn tại showroom</h2>
      <div className="mt-8 grid grid-cols-2 gap-2 sm:flex" role="group" aria-label="Chọn danh mục">
        {categories.map((c) => (
          <button key={c.id} type="button" aria-pressed={tab === c.id} onClick={() => capture(() => setTab(c.id))} className={`min-h-12 rounded-xl px-3 sm:px-5 font-semibold transition-colors ${tab === c.id ? "bg-blue text-white" : "bg-white hover:text-blue"}`}>{c.name}</button>
        ))}
      </div>
      <ul ref={list} className={`mt-9 ${grid} wide:min-h-[40vw]`}>{shown.map((p) => <li key={p.slug} data-flip-id={p.slug} className="[&_.bg-mist]:bg-white"><ProductCard p={p} /></li>)}</ul>
      <Link href={`/danh-muc/${tab}`} className="btn btn-blue mt-11 w-full sm:w-auto">
        Xem cả {total} mẫu {categories.find((c) => c.id === tab)!.name.toLowerCase()} <ArrowIcon className="size-5" />
      </Link>
    </section>
  );
}
