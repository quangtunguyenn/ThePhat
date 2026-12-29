import Link from "next/link";

export default function NotFound() {
  return (
    <section className="gutter grid min-h-svh place-content-center justify-items-start bg-blue pt-(--nav-h) text-white">
      <h1 className="display text-title">Không tìm thấy trang này</h1>
      <p className="mt-3 text-lead">Đường dẫn có thể đã đổi. Xem lại danh mục gạch hoặc về trang chủ.</p>
      <div className="mt-7 flex flex-wrap gap-3"><Link href="/" className="btn">Về trang chủ</Link><Link href="/danh-muc/gach-op-lat" className="btn btn-line">Xem gạch ốp lát</Link></div>
    </section>
  );
}
