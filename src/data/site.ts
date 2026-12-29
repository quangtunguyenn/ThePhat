// Trên Vercel tự lấy tên miền chính của dự án
export const host = process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3125");

export const site = {
  name: "Thể Oanh Vật Liệu Xây Dựng",
  short: "Thể Oanh",
  slogan: "Vững niềm tin – Xây tổ ấm",
  description:
    "Showroom gạch ốp lát, thiết bị vệ sinh, thiết bị bếp và đèn trang trí tại Mỹ Đức, Hà Nội. Hai cơ sở, hơn 2000 m² trưng bày. Miễn phí xe đưa đón trong 30 km, thiết kế ốp lát 3D và vận chuyển tới chân công trình.",
  phone: "0829990888",
  phoneDisplay: "0829 990 888",
  zalo: "https://zalo.me/0829990888",
  facebook: "https://www.facebook.com/theoanhvlxd",
  messenger: "https://m.me/theoanhvlxd",
};

/** Địa chỉ lấy từ trang Facebook của Thể Oanh, số riêng từng cơ sở lấy từ video giới thiệu showroom. */
export const branches = [
  {
    id: "kinh-dao",
    name: "Cơ sở 1, Kinh Đào",
    address: "Số 71 Ngã tư Kinh Đào, Hồng Sơn (An Mỹ cũ), Mỹ Đức, Hà Nội",
    phone: "0355674888",
    phoneDisplay: "0355 674 888",
    photo: "showroom/cua-kinh-dao",
    // Google Maps chưa có ghim riêng cho cơ sở 1: đang trỏ vào khu Kinh Đào. Thay bằng toạ độ cửa hàng khi khách gửi.
    query: "20.7537067,105.6984455",
  },
  {
    id: "te-tieu",
    name: "Cơ sở 2, Tế Tiêu",
    address: "Số 595 đường đi cầu Dậm, Đại Nghĩa, Tế Tiêu, Mỹ Đức, Hà Nội",
    phone: "0828666661",
    phoneDisplay: "0828 666 661",
    photo: "showroom/cua-te-tieu",
    query: "20.686827,105.7204535",
  },
] as const;

export const mapEmbed = (q: string) => `https://www.google.com/maps?q=${q}&z=15&hl=vi&output=embed`;
export const mapRoute = (q: string) => `https://www.google.com/maps/dir/?api=1&destination=${q}`;

export const nav = [
  { label: "Gạch ốp lát", href: "/danh-muc/gach-op-lat" },
  { label: "Thiết bị vệ sinh", href: "/danh-muc/thiet-bi-ve-sinh" },
  { label: "Thiết bị bếp", href: "/danh-muc/thiet-bi-bep" },
  { label: "Đèn trang trí", href: "/danh-muc/den-trang-tri" },
  { label: "Khuyến mãi", href: "/#khuyen-mai" },
  { label: "Showroom", href: "/#co-so" },
];

/** Hãng xuất hiện trên biển hiệu, quầy kệ và poster của showroom. */
export const brands = ["TOTO", "INAX", "Caesar", "American Standard", "Viglacera", "Vitto", "Perfetto", "Tasa", "Catalan", "Cotto", "Thạch Bàn", "Amy Grupo", "Novocera", "Grand X", "Köcher", "Bosch", "Karofi", "Ferroli", "Dulux"];
