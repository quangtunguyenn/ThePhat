import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Motion } from "@/components/providers/Motion";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { branches, host, site } from "@/data/site";
import "./globals.css";

// Archivo kéo rộng 112% và in đậm ra đúng dáng chữ nổi biển hiệu. Be Vietnam Pro vẽ riêng cho dấu tiếng Việt, đọc rõ ở cỡ nhỏ.
// File trong src/fonts đã cắt còn chữ Latin và tiếng Việt, Archivo chốt một độ đậm, nên cả bốn file chỉ khoảng 107 KB.
const display = localFont({ src: "../fonts/archivo-112-700.woff2", weight: "700", variable: "--font-archivo" });
const sans = localFont({
  src: [
    { path: "../fonts/be-vietnam-pro-400.woff2", weight: "400" },
    { path: "../fonts/be-vietnam-pro-500.woff2", weight: "500" },
    { path: "../fonts/be-vietnam-pro-600.woff2", weight: "600" },
  ],
  variable: "--font-bvp",
});

const title = "Thể Oanh Vật Liệu Xây Dựng | Gạch ốp lát, thiết bị vệ sinh tại Mỹ Đức, Hà Nội";

export const metadata: Metadata = {
  metadataBase: new URL(host),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: { type: "website", locale: "vi_VN", siteName: site.name, title, description: site.description, images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Thể Oanh, gạch ốp lát và thiết bị vệ sinh" }] },
};

export const viewport: Viewport = { themeColor: "#1a3fd9" };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": branches.map((b) => ({
    "@type": "HomeGoodsStore",
    name: `${site.name}, ${b.name}`,
    description: site.description,
    telephone: b.phone,
    url: host,
    image: `${host}/images/og.jpg`,
    address: { "@type": "PostalAddress", streetAddress: b.address, addressRegion: "Hà Nội", addressCountry: "VN" },
    sameAs: [site.facebook],
  })),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
        <Motion />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
