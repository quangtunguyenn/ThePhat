"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { SearchIcon } from "@/components/icons";
import { Select } from "@/components/ui/Select";
import { finishes, tileSizes, tones } from "@/data/products";

/** Tìm nhanh mẫu gạch: ba câu hỏi khách nào cũng gặp khi chọn gạch, dẫn thẳng tới danh mục đã lọc. */
export function TileFinder() {
  const router = useRouter();
  const [pick, setPick] = useState({ size: 0, finish: 0, tone: 0 });
  const go = () => {
    const q = new URLSearchParams();
    if (pick.size) q.set("kho", tileSizes[pick.size - 1]);
    if (pick.finish) q.set("mat", finishes[pick.finish - 1].id);
    if (pick.tone) q.set("tong", tones[pick.tone - 1].id);
    router.push(`/danh-muc/gach-op-lat${q.size ? `?${q}` : ""}`);
  };
  return (
    <div className="grid gap-x-5 gap-y-4 rounded-2xl bg-white p-5 text-ink shadow-[0_20px_50px_rgb(11_22_80/0.2)] sm:grid-cols-3 wide:mx-auto wide:max-w-[62rem] wide:grid-cols-[1fr_1fr_1fr_auto] wide:items-end wide:p-6">
      <Select name="kho" label="Kích thước gạch" options={["Tất cả kích thước", ...tileSizes.map((s) => `${s} cm`)]} onChange={(size) => setPick({ ...pick, size })} />
      <Select name="mat" label="Bề mặt" options={["Tất cả bề mặt", ...finishes.map((f) => f.name)]} onChange={(finish) => setPick({ ...pick, finish })} />
      <Select name="tong" label="Tông màu" options={["Tất cả tông màu", ...tones.map((t) => t.name)]} onChange={(tone) => setPick({ ...pick, tone })} />
      <button type="button" onClick={go} className="btn btn-blue sm:col-span-3 wide:col-span-1"><SearchIcon className="size-5" /> Tìm mẫu gạch</button>
    </div>
  );
}
