"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowIcon, CloseIcon, MenuIcon } from "@/components/icons";
import { lockScroll } from "@/components/providers/SmoothScroll";
import { Logo } from "@/components/ui/Logo";
import { nav, site } from "@/data/site";

/** Thanh menu là dải biển hiệu xanh. Luôn cố định khi cuộn. */
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="gutter fixed inset-x-0 top-0 z-50 flex h-(--nav-h) items-center justify-between gap-4 bg-blue text-white">
        <Link href="/" aria-label={`${site.name}, về trang chủ`}>
          <Logo />
        </Link>
        <nav aria-label="Menu chính" className="hidden items-center gap-[clamp(1rem,1.9vw,2.25rem)] text-[0.9375rem] font-medium min-[1200px]:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined} className="relative py-3 whitespace-nowrap after:absolute after:inset-x-0 after:bottom-2 after:h-0.5 after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-400 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={`tel:${site.phone}`} className="btn hidden min-h-11 px-5 whitespace-nowrap wide:inline-flex">{site.phoneDisplay}</a>
          <button type="button" onClick={() => setOpen(true)} aria-expanded={open} aria-label="Mở menu" className="-mr-2.5 grid size-12 place-items-center min-[1200px]:hidden">
            <MenuIcon className="size-7" />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-blue text-white transition-[clip-path,visibility] duration-600 ease-out-soft min-[1200px]:hidden ${open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"}`}>
        <div className="gutter flex h-(--nav-h) shrink-0 items-center justify-between">
          <Logo />
          <button type="button" onClick={() => setOpen(false)} aria-label="Đóng menu" className="-mr-2.5 grid size-12 place-items-center">
            <CloseIcon className="size-7" />
          </button>
        </div>
        <nav aria-label="Menu điện thoại" className="gutter flex flex-1 flex-col justify-center py-6">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="display flex items-center justify-between border-b border-white/25 py-3.5 text-[1.6rem]">
              {n.label}
              <ArrowIcon className="size-5 text-gold" />
            </Link>
          ))}
          <div className="mt-8 grid gap-3">
            <Link href="/#thiet-ke-3d" onClick={() => setOpen(false)} className="btn">Nhận thiết kế 3D miễn phí</Link>
            <a href={`tel:${site.phone}`} className="btn btn-line">Gọi {site.phoneDisplay}</a>
          </div>
        </nav>
      </div>
    </>
  );
}
