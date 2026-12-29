import type { Metadata } from "next";
import { HomeCatalog } from "@/components/product/Catalog";
import { About } from "@/components/sections/About";
import { Branches } from "@/components/sections/Branches";
import { Categories } from "@/components/sections/Categories";
import { Design3D } from "@/components/sections/Design3D";
import { Free } from "@/components/sections/Free";
import { Hero } from "@/components/sections/Hero";
import { Promo } from "@/components/sections/Promo";
import { Rooms } from "@/components/sections/Rooms";
import { Showroom } from "@/components/sections/Showroom";
import { Shuttle } from "@/components/sections/Shuttle";
import { Why } from "@/components/sections/Why";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Thứ tự kể chuyện: hứa hẹn → tìm nhanh → giới thiệu → tin cậy → gợi ý → chọn mẫu → lý do chọn → giá → miễn phí → thiết kế → đón xe → tới nơi. */
export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <About />
      <Showroom />
      <Rooms />
      <HomeCatalog />
      <Why />
      <Promo />
      <Free />
      <Design3D />
      <Shuttle />
      <Branches />
    </>
  );
}
