/* eslint-disable @next/next/no-img-element -- hai file tĩnh nhỏ, không cần bộ tối ưu ảnh */
import { site } from "@/data/site";

/** Biểu tượng và chữ THỂ OANH lấy nguyên từ logo của khách; chỉ đặt trên nền xanh như bản gốc. */
export function Logo({ slogan = true }: { slogan?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <img src="/favicon.svg" alt="" width={52} height={52} className="size-11 wide:size-13" />
      <span>
        <img src="/images/logo-chu.webp" alt={site.short} width={520} height={127} className="h-6 w-auto wide:h-7" />
        {slogan && <span className="mt-1 block text-[0.6875rem] leading-none font-medium whitespace-nowrap text-white italic wide:text-xs">{site.slogan}</span>}
      </span>
    </span>
  );
}
