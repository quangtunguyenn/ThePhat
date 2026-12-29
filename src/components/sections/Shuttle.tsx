import { Agree } from "@/components/ui/Agree";
import { Select } from "@/components/ui/Select";
import { PickupMap } from "./PickupMap";

export function Shuttle() {
  return (
    <section id="xe-dua-don" className="gutter py-18 wide:py-28">
      <div className="items-end justify-between gap-10 wide:flex">
        <h2 data-split className="display max-w-[15ch] text-title">Bạn ở trong vòng 30 km? Xe đến đón</h2>
        <p className="mt-4 max-w-[42ch] text-lead text-soft">Chọn ngày và buổi, xe của Thể Oanh đón cả nhà đến xem gạch rồi đưa về. Miễn phí.</p>
      </div>
      <div className="relative mt-9 overflow-clip rounded-3xl bg-[#e6eaf4] min-[1280px]:flex min-[1280px]:min-h-[min(48vw,84svh)]">
        <PickupMap />
        <form className="grid gap-5 bg-white p-6 sm:grid-cols-2 sm:p-9 min-[1280px]:relative min-[1280px]:m-6 min-[1280px]:ml-auto min-[1280px]:w-[27.5rem] min-[1280px]:gap-4 min-[1280px]:self-center min-[1280px]:rounded-2xl min-[1280px]:p-7 min-[1280px]:shadow-[0_18px_50px_rgb(11_22_80/0.18)]">
          <label className="field-label">Tên của bạn<input name="ten" autoComplete="name" className="field" /></label>
          <label className="field-label">SĐT hoặc Zalo<input name="sdt" type="tel" autoComplete="tel" className="field" /></label>
          <label className="field-label sm:col-span-2">Đón ở đâu<input name="diem-don" autoComplete="street-address" placeholder="Thôn, xã" className="field" /></label>
          <label className="field-label">Ngày muốn đi<input name="ngay" type="date" className="field" /></label>
          <Select name="buoi" label="Buổi" options={["Buổi sáng", "Buổi chiều"]} />
          <Select name="so-nguoi" label="Số người đi" options={["1-2 người", "3-4 người", "5-7 người"]} />
          <Select name="co-so" label="Muốn xem cơ sở" options={["Gần nhà nhất", "Kinh Đào", "Tế Tiêu"]} />
          <Agree submit="Đăng ký xe đưa đón" />
        </form>
      </div>
    </section>
  );
}
