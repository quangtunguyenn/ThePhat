import { FacebookIcon, MessengerIcon, PhoneIcon, ZaloIcon } from "@/components/icons";
import { site } from "@/data/site";

const items = [
  { label: `Gọi ${site.phoneDisplay}`, href: `tel:${site.phone}`, Icon: PhoneIcon, size: "size-7 wide:size-8" },
  { label: "Nhắn Zalo", href: site.zalo, Icon: ZaloIcon, size: "size-9 wide:size-10" },
  { label: "Nhắn Messenger", href: site.messenger, Icon: MessengerIcon, size: "size-9 wide:size-10" },
  { label: "Trang Facebook", href: site.facebook, Icon: FacebookIcon, size: "size-9 wide:size-10" },
];

/** Bốn icon liên hệ. Icon Zalo để nguyên bản: không nền, không viền, không bo tròn. */
export function FloatingContact() {
  return (
    <nav aria-label="Liên hệ nhanh" className="fixed right-1 bottom-3 z-40 flex flex-col wide:right-3 wide:bottom-5 wide:gap-1">
      {items.map(({ label, href, Icon, size }) => (
        <a key={label} href={href} aria-label={label} {...(href.startsWith("http") && { target: "_blank", rel: "noreferrer" })} className="group relative grid size-11 place-items-center wide:size-12">
          <Icon className={`${size} transition-transform duration-400 ease-out-soft group-hover:-translate-y-1`} />
          <span className="pointer-events-none absolute right-full mr-2 hidden translate-x-2 rounded-lg bg-ink px-3.5 py-2 text-sm whitespace-nowrap text-white opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 wide:block">
            {label}
          </span>
        </a>
      ))}
    </nav>
  );
}
