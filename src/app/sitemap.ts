import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { host } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: host }, ...categories.map((c) => ({ url: `${host}/danh-muc/${c.id}` })), ...products.map((p) => ({ url: `${host}/san-pham/${p.slug}` }))];
}
