import type { MetadataRoute } from "next";
import { host } from "@/data/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${host}/sitemap.xml` };
}
