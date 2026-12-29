import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Catalog } from "@/components/product/Catalog";
import { Photo } from "@/components/ui/Photo";
import { categories } from "@/data/products";

type Props = { params: Promise<{ category: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ category: c.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const c = categories.find((x) => x.id === category);
  return c ? { title: c.name, description: c.line, alternates: { canonical: `/danh-muc/${c.id}` } } : {};
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const c = categories.find((x) => x.id === category);
  if (!c) notFound();
  return (
    <>
      <div className="bg-blue pt-(--nav-h) text-white wide:grid wide:grid-cols-[1.4fr_1fr]">
        <div className="gutter flex flex-col justify-end pt-8 pb-10 wide:py-14">
          <h1 className="display text-[clamp(2.3rem,1.5rem+4vw,5.4rem)]">{c.name}</h1>
          <p className="mt-3 max-w-[52ch] text-lead text-white/90">{c.line}</p>
        </div>
        <div className="relative hidden min-h-72 overflow-clip rounded-tl-3xl wide:block"><Photo name={c.photo} alt={`Khu ${c.name.toLowerCase()} tại showroom Thể Oanh`} sizes="42vw" focus="50% 60%" priority /></div>
      </div>
      <nav aria-label="Danh mục khác" className="gutter flex gap-6 overflow-x-auto border-b border-line [scrollbar-width:none]">
        {categories.map((x) => (
          <Link key={x.id} href={`/danh-muc/${x.id}`} aria-current={x.id === c.id ? "page" : undefined} className="border-b-3 border-transparent py-4 font-semibold whitespace-nowrap text-soft hover:text-blue aria-[current=page]:border-gold aria-[current=page]:text-ink">{x.name}</Link>
        ))}
      </nav>
      <section className="gutter min-h-[70svh] pt-9 pb-20 wide:pt-12 wide:pb-32">
        <Suspense><Catalog key={c.id} category={c.id} /></Suspense>
      </section>
    </>
  );
}
