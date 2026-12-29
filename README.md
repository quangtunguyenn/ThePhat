# Thể Oanh Vật Liệu Xây Dựng – website showroom

Next.js 16 (App Router), React 19, Tailwind 4, GSAP. Bản hiện tại chỉ có giao diện, chưa có backend.

```bash
npm install
npm run dev        # http://localhost:3125
npm run build && npm start
npm run lint
npm run typecheck
```

Trên Vercel không cần cấu hình gì thêm. Muốn cố định tên miền thì đặt `NEXT_PUBLIC_SITE_URL`. Sitemap, robots và ảnh chia sẻ dùng giá trị này.

## Sửa nội dung

| Cần sửa | File |
|---|---|
| Số điện thoại, địa chỉ, bản đồ, menu, thương hiệu | `src/data/site.ts` |
| Sản phẩm, giá, bộ lọc | `src/data/products.ts` |
| Khối khuyến mãi | `src/components/sections/Promo.tsx` |
| Màu, cỡ chữ | `src/app/globals.css` |

Mỗi sản phẩm trong `products.ts` tự có trang `/san-pham/<slug>` và tự vào danh mục, bộ lọc, sitemap.

## Ảnh

`photos-data/` là ảnh gốc của khách, không đưa lên git. `scripts/build-images.mjs` cắt, nắn phẳng vân gạch và xuất AVIF vào `public/images/`.

```bash
npm run images              # dựng tất cả
npm run images -- 3618      # chỉ dựng ảnh có tên chứa "3618"
```

## Bản đồ xe đưa đón

`scripts/build-map.mjs` tạo `public/images/ban-do.svg` và `src/data/pickup.json` từ dữ liệu OpenStreetMap, quãng đường tính bằng OSRM. Phải giữ dòng ghi nguồn "© OpenStreetMap" trên bản đồ.

## Form

Nút gửi và nút "Điều khoản và chính sách riêng tư" chỉ để trình bày, bấm không làm gì. Riêng checkbox hoạt động. Khi có backend, sửa `src/components/ui/Agree.tsx`: đổi nút gửi thành `type="submit"` rồi xử lý `onSubmit` ở form trong `Design3D.tsx` và `Shuttle.tsx`.

## Cần khách xác nhận

- Ghim Google Maps của cơ sở 1 (Kinh Đào): bản đồ đang chỉ khu vực ngã tư, chưa phải đúng cửa hàng. Sửa trong `src/data/site.ts`.
- Địa chỉ hai cơ sở, lấy từ trang Facebook của cửa hàng.
- Số điện thoại riêng của hai cơ sở, lấy từ video của cửa hàng.
- Thời hạn từng khuyến mãi và giờ mở cửa.
- Giá bán. Grand X, Amygres và phần lớn INAX theo giá niêm yết của hãng; gạch Vitto, Novocera, Golden Onyx, đèn và vài món còn lại là giá ước theo thị trường.
- Ảnh gốc của các mẫu đèn: ảnh hiện có nhỏ nên đang hiển thị ở cỡ hạn chế.
- Gạch Elegance Grey chưa đăng vì thiếu thông số.
