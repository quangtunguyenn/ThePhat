import Link from "next/link";
import { ArrowIcon } from "@/components/icons";
import { Photo } from "@/components/ui/Photo";

/** Giới thiệu ngắn: chỉ nói điều có trên biển hiệu và tài liệu của Thể Oanh, ảnh chụp tại showroom. */
export function About() {
  return (
    <section id="ve-chung-toi" className="gutter bg-white pb-18 wide:pb-32">
      <div className="grid gap-10 wide:grid-cols-[1fr_1.12fr] wide:items-center wide:gap-[6vw]">
        <div>
          <p className="font-semibold text-blue">Về chúng tôi</p>
          <h2 data-split className="display mt-3 text-title">Thể Oanh, nơi chọn xong vật liệu cho cả ngôi nhà</h2>
          <div className="mt-6 grid max-w-[56ch] gap-4 text-lead text-soft">
            <p>Chúng tôi là siêu thị vật liệu xây dựng tại Mỹ Đức, Hà Nội, có hai cơ sở ở Kinh Đào và Tế Tiêu. Gạch ốp lát, thiết bị vệ sinh, thiết bị bếp và đèn trang trí đều bày sẵn để bạn xem, sờ và so ngay tại chỗ.</p>
            <p>Làm nhà là việc lớn. Vì vậy Thể Oanh đi cùng bạn từ lúc đo phòng, phối gạch trên bản 3D cho tới khi hàng về tới chân công trình.</p>
          </div>
          <p className="display mt-7 border-t-2 border-gold pt-5 text-head text-ink">Vững niềm tin, xây tổ ấm</p>
          <Link href="/#co-so" className="link mt-2">Xem hai cơ sở <ArrowIcon className="size-5" /></Link>
        </div>
        <div className="grid grid-cols-[1.35fr_1fr] gap-3 wide:gap-5">
          <div data-lay className="relative aspect-[4/5] overflow-clip rounded-2xl"><Photo name="showroom/sanh" alt="Sảnh showroom Thể Oanh với các khu thiết bị vệ sinh" sizes="(min-width: 1024px) 28vw, 52vw" /></div>
          <div data-lay className="relative overflow-clip rounded-2xl"><Photo name="showroom/quay" alt="Quầy lễ tân showroom Thể Oanh" sizes="(min-width: 1024px) 24vw, 46vw" focus="50% 20%" /></div>
        </div>
      </div>
    </section>
  );
}
