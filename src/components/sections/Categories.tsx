import Link from "next/link";
import { BathIcon, CubeIcon, KitchenIcon, LampIcon, TileIcon } from "@/components/icons";

const items = [
  { name: "Gạch ốp lát", note: "Lọc theo khổ và bề mặt", href: "/danh-muc/gach-op-lat", Icon: TileIcon },
  { name: "Thiết bị vệ sinh", note: "Combo từ 10.269.000 đ", href: "/danh-muc/thiet-bi-ve-sinh", Icon: BathIcon },
  { name: "Thiết bị bếp", note: "Bếp từ, hút mùi, rửa bát", href: "/danh-muc/thiet-bi-bep", Icon: KitchenIcon },
  { name: "Đèn trang trí", note: "Đèn LED ốp trần pha lê", href: "/danh-muc/den-trang-tri", Icon: LampIcon },
  { name: "Thiết kế ốp lát 3D", note: "Miễn phí theo bản vẽ", href: "/#thiet-ke-3d", Icon: CubeIcon },
];

/** Danh mục icon tròn theo yêu cầu; viền vàng hai vòng lấy từ biểu tượng tròn trong logo. */
export function Categories() {
  return (
    <section aria-label="Danh mục" className="gutter pt-14 pb-16 wide:pt-24 wide:pb-28">
      <ul data-rise="children" className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 wide:grid-cols-5">
        {items.map(({ name, note, href, Icon }) => (
          <li key={name} className="last:max-sm:col-span-2">
            <Link href={href} className="cat group flex flex-col items-center text-center">
              <span className="relative grid size-28 place-items-center wide:size-[min(11vw,10.5rem)]">
                <svg viewBox="0 0 100 100" className="cat-ring absolute inset-0 size-full -rotate-90" aria-hidden="true">
                  <circle pathLength={1} cx="50" cy="50" r="42.5" className="fill-mist transition-colors duration-400 group-hover:fill-blue" />
                  <circle pathLength={1} cx="50" cy="50" r="48" fill="none" stroke="var(--color-gold)" strokeWidth="2.4" />
                </svg>
                <Icon className="cat-icon relative size-12 text-blue transition-colors duration-400 group-hover:text-white wide:size-[42%]" />
              </span>
              <span className="display mt-5 text-lg wide:text-xl">{name}</span>
              <span className="mt-1 text-sm text-soft wide:text-base">{note}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
