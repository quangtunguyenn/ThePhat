import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Photo } from "@/components/ui/Photo";

const names = ["TOTO", "INAX", "Caesar", "American Standard", "Viglacera", "Vitto", "Grand X", "Bosch"];

/** Bốn lý do xếp như bốn viên gạch khác khổ. Ba khoản miễn phí có phần riêng ở dưới nên không nhắc lại. */
export function Why() {
  return (
    <section id="vi-sao" className="gutter bg-white py-18 wide:py-32">
      <h2 data-split className="display text-title">Vì sao chọn Thể Oanh</h2>
      <ul data-rise="children" className="mt-9 grid gap-4 wide:mt-14 wide:grid-cols-[1.25fr_1fr_1fr] wide:grid-rows-[1fr_1.15fr] wide:gap-5">
        <li className="relative isolate flex min-h-[26rem] items-end overflow-clip rounded-2xl p-6 text-white wide:row-span-2 wide:min-h-[42rem] wide:p-9">
          <Photo name="showroom/gach-am" alt="Kệ mẫu gạch thật tại showroom Thể Oanh" sizes="(min-width: 1024px) 36vw, 92vw" className="-z-20" />
          <span className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgb(5_8_24/0.94),rgb(5_8_24/0.55)_32%,transparent_62%)]" />
          <Reason name="Xem gạch thật, không chọn qua ảnh">Hơn 1000 mẫu gạch bày sẵn, nhiều mẫu đã lát thành lối đi. Bạn thấy đúng màu, đúng độ bóng dưới ánh đèn trong nhà.</Reason>
        </li>
        <li className="flex flex-col justify-between gap-8 rounded-2xl bg-blue p-6 text-white wide:p-8">
          <Reason name="Giá ghi rõ từng mẫu">Mỗi mẫu gạch trên web đều có giá, kích thước và bề mặt. Tính trước ở nhà rồi hãy đến.</Reason>
          <Link href="/danh-muc/gach-op-lat" className="inline-flex min-h-11 items-center gap-2 font-semibold text-gold-soft hover:underline hover:underline-offset-6">Xem giá gạch <ArrowIcon className="size-5" /></Link>
        </li>
        <li className="flex flex-col justify-between gap-8 rounded-2xl bg-mist p-6 wide:p-8">
          <Reason name="Hãng quen tên" soft>Gạch, sen vòi, bếp đều của hãng bạn tra cứu được thông số.</Reason>
          <p className="flex flex-wrap gap-x-4 gap-y-1 font-semibold text-blue">{names.map((n) => <span key={n}>{n}</span>)}</p>
        </li>
        <li className="grid overflow-clip rounded-2xl bg-navy text-white sm:grid-cols-2 wide:col-span-2">
          <div className="flex items-end p-6 wide:p-8"><Reason name="Đủ đồ cho cả căn nhà">Phòng tắm, bếp, đèn và gạch nằm cùng một showroom. Đặt cạnh nhau để phối màu, đỡ phải chạy nhiều cửa hàng.</Reason></div>
          <div className="relative min-h-64 max-sm:order-first"><Photo name="showroom/phong-kinh" alt="Phòng tắm kính dựng mẫu tại showroom" sizes="(min-width: 1024px) 34vw, 92vw" focus="50% 60%" /></div>
        </li>
      </ul>
    </section>
  );
}

const Reason = ({ name, children, soft }: { name: string; children: string; soft?: boolean }) => (
  <div>
    <h3 className="display text-head">{name}</h3>
    <p className={`mt-2.5 max-w-[46ch] ${soft ? "text-soft" : "text-white/90"}`}>{children}</p>
  </div>
);
