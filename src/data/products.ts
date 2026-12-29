import type { PhotoName } from "@/components/ui/Photo";

export type CategoryId = "gach-op-lat" | "thiet-bi-ve-sinh" | "thiet-bi-bep" | "den-trang-tri";
export type Finish = "bong" | "mo" | "san";
export type Tone = "trang" | "kem" | "xam" | "den" | "nau" | "cam";

export type Product = {
  slug: string;
  name: string;
  code: string;
  brand: string;
  category: CategoryId;
  /** Nhóm nhỏ trong danh mục, dùng để lọc thiết bị. */
  group: string;
  image: PhotoName;
  gallery: { photo: PhotoName; alt: string }[];
  /** Dòng tóm tắt trên thẻ. */
  brief: string;
  intro: string;
  specs: [string, string][];
  /** Gạch: giá một m². Thiết bị: giá một món hoặc một bộ. */
  price: number;
  oldPrice?: number;
  gift?: string;
  /** Chỉ có ở gạch: cạnh ngắn x cạnh dài, cm. */
  tile?: { w: number; h: number; size: string; finish: Finish; tone: Tone; /** Bề rộng, bề cao khi dựng viên gạch lên: có mẫu vân nằm ngang. */ face: [number, number] };
};

export const categories: { id: CategoryId; name: string; line: string; photo: PhotoName }[] = [
  { id: "gach-op-lat", name: "Gạch ốp lát", line: "Lọc theo kích thước, bề mặt và tông màu. Mỗi mẫu là ảnh vân gạch thật, đủ thông số để bạn so với bản vẽ.", photo: "rooms/pietra-silver" },
  { id: "thiet-bi-ve-sinh", name: "Thiết bị vệ sinh", line: "Combo trọn phòng tắm, bồn cầu liền khối, chậu lavabo, sen vòi và phụ kiện.", photo: "rooms/grosero-bath" },
  { id: "thiet-bi-bep", name: "Thiết bị bếp", line: "Bếp từ, máy hút mùi, máy rửa bát, chậu và vòi rửa.", photo: "kitchen/kocher-x15s-closed" },
  { id: "den-trang-tri", name: "Đèn trang trí", line: "Đèn LED ốp trần khung hợp kim, viền pha lê cho phòng khách và phòng ngủ.", photo: "rooms/pearl-hall" },
];

export const finishes: { id: Finish; name: string }[] = [
  { id: "bong", name: "Bóng" },
  { id: "mo", name: "Mờ mịn" },
  { id: "san", name: "Mờ sần" },
];
export const tones: { id: Tone; name: string; color: string }[] = [
  { id: "trang", name: "Trắng", color: "#f7f7f5" },
  { id: "kem", name: "Kem", color: "#efe2cd" },
  { id: "xam", name: "Xám", color: "#a3a5aa" },
  { id: "den", name: "Đen", color: "#22242a" },
  { id: "nau", name: "Nâu", color: "#6b5846" },
  { id: "cam", name: "Cam đất", color: "#bd6a38" },
];

/** Ảnh bối cảnh thì phủ kín khung; ảnh sản phẩm nền trắng thì hiện trọn hình. */
export const isScene = (photo: string) => /^(rooms|promo)|kocher|-scene$/.test(photo);

export const vnd = (n: number) => `${n.toLocaleString("vi-VN")} đ`;

/* ---------- Gạch ---------- */
/* Giá mỗi m², đồng. Amygres và Lorenzo Bernini: giá niêm yết trên amy.vn. Vitto, Perfetto: theo mức các đại lý đang bán (280.000-440.000 đ).
   Novocera, Golden Onyx: ước theo gạch nhập cùng khổ. Cần Thể Oanh duyệt lại trước khi mở bán. */
const m2Price: Record<string, number> = {
  "pearl-onyx": 690000, "grosero-beige": 720000, "golden-onyx": 650000,
  "3618": 425000, "3614": 395000, "3629": 440000, "3626": 420000, "3624": 410000,
  "39201": 385000, "39203": 370000, "39204": 375000, "39205": 375000, "39206": 390000, "39207": 385000, "39208": 390000,
  "39001": 380000, "39002": 390000, "39003": 385000, "39005": 385000,
  "39103": 355000, "39104": 355000, "39105": 365000, "39106": 370000, "39107": 370000,
  "39051": 345000, "39052": 350000, "39053": 345000, "39054": 345000, "39055": 350000, "39057": 345000,
  "32051": 335000, "32052": 335000, "32053": 335000, "32054": 340000, "32055": 340000, "32132": 375000, "32133": 380000, "32134": 375000,
  "21a4803426": 360000, "21a4803427": 360000, "21a4803013": 360000, "21a4803014": 360000, "21b4803095": 380000,
  "nail-09": 330000, "nail-01": 330000, "nail-art-09": 345000, "nail-art-01": 345000, "nail-decor-09": 365000, "nail-decor-01": 365000,
};

type Room = [PhotoName, string];
type Row = [key: string, code: string, look: string, tone: Tone, extra?: { faces?: number; rooms?: Room[]; body?: string }];

function tilesOf(brand: string, line: string, w: number, h: number, finish: Finish, finishName: string, common: [string, string][], rows: Row[]): Product[] {
  const size = `${w}×${h}`;
  return rows.map(([key, code, look, tone, x = {}]) => ({
    slug: `gach-${key}`,
    name: `Gạch ${brand} ${code}`,
    code,
    brand,
    category: "gach-op-lat",
    group: line,
    image: `tiles/${key}` as PhotoName,
    gallery: (x.rooms ?? []).map(([photo, alt]) => ({ photo, alt })),
    brief: `${size} cm, ${finishName.split(" (")[0].toLowerCase()}`,
    intro: `${look}.`,
    specs: [
      ["Thương hiệu", brand],
      ["Kích thước", `${w * 10} × ${h * 10} mm`],
      ["Bề mặt", finishName],
      ...(x.body ? ([["Xương gạch", x.body]] as [string, string][]) : []),
      ...common,
      ...(x.faces ? ([["Số mặt vân", `${x.faces}`]] as [string, string][]) : []),
    ],
    price: m2Price[key],
    tile: { w, h, size, finish, tone, face: /^(nail|21a48030)/.test(key) ? [h, w] : [w, h] },
  }));
}

const nail09: Room[] = [["rooms/nail09-living", "Phòng khách trần gỗ lát gạch Nail 09"], ["rooms/nail09-hall", "Phòng ăn lớn lát gạch Nail 09"], ["rooms/nail09-dining", "Bàn ăn tròn trong phòng ốp gạch Nail 09"], ["rooms/nail09-bath", "Phòng tắm hai chậu ốp gạch Nail 09"], ["rooms/nail09-garden", "Tiểu cảnh trong nhà lát gạch Nail 09"]];
const nail01: Room[] = [["rooms/nail01-kitchen", "Bếp mở lát gạch Nail 01"], ["rooms/nail01-court", "Sân trong có mái kính lát gạch Nail 01"], ["rooms/nail01-yard", "Sân thượng lát gạch Nail 01 lúc hoàng hôn"]];
const novocera: [string, string][] = [["Xuất xứ", "Ấn Độ"], ["Độ hút nước", "< 0,5%"]];

const tileProducts: Product[] = [
  ...tilesOf("Novocera", "Vân đá quý", 120, 120, "bong", "Bóng (Gloss)", [["Xương gạch", "Xương trắng"], ...novocera, ["Độ dày", "9 mm"], ["Chứng nhận", "Vinacontrol, phương thức 5"]], [
    ["pearl-onyx", "Pearl Onyx", "Nền trắng ngọc, mây vàng nhạt chạy rất nhẹ. Khổ vuông lớn, ít đường ron", "trang", { faces: 3, rooms: [["rooms/pearl-dining", "Phòng ăn liền bếp lát gạch Pearl Onyx"], ["rooms/pearl-hall", "Sảnh phòng khách tân cổ điển lát gạch Pearl Onyx"]] }],
  ]),
  ...tilesOf("Novocera", "Vân đá quý", 80, 160, "bong", "Bóng (Gloss Endless)", [["Xương gạch", "Porcelain"], ...novocera, ["Độ dày", "8,8 mm"], ["Chứng nhận", "Vinacontrol, phương thức 5"]], [
    ["grosero-beige", "Grosero Beige", "Nền be sáng, vân nối liền từ viên này sang viên khác", "kem", { faces: 4, rooms: [["rooms/grosero-bed", "Phòng ngủ lát gạch Grosero Beige"], ["rooms/grosero-living", "Phòng khách lát gạch Grosero Beige"], ["rooms/grosero-bath", "Phòng tắm ốp gạch Grosero Beige"]] }],
  ]),
  ...tilesOf("Vitto", "Vitto Signature", 60, 120, "bong", "Bóng, men kim cương", [["Độ dày", "10 mm"]], [
    ["3618", "3618", "Nền trắng, vân khói vàng nâu nổi rõ. Hợp làm mảng tường nhấn", "trang", { faces: 3, body: "Porcelain", rooms: [["rooms/3618-shop", "Mảng tường cửa hàng ốp gạch 3618"]] }],
    ["3614", "3614", "Nền trắng, vân xám mảnh kiểu đá Ý", "trang", { faces: 3, body: "Porcelain" }],
    ["3629", "3629", "Nền đen, vân trắng xám chạy dày. Dùng cho vách nhấn hoặc viền", "den", { faces: 3, body: "Porcelain" }],
    ["3626", "3626", "Xám đậm vân xiên, nhìn khoẻ và sang", "xam", { faces: 3, body: "Porcelain" }],
    ["3624", "3624", "Xám xanh vân mịn chạy chéo", "xam", { faces: 4, body: "Porcelain" }],
  ]),
  ...tilesOf("Vitto", "Vitto Signature", 60, 120, "bong", "Bóng, men kim cương", [["Xương gạch", "Ultra Porcelain"]], [
    ["39201", "39201", "Trắng sáng, vân xám nhạt thưa", "trang", { faces: 3 }],
    ["39203", "39203", "Gần như trắng trơn, chỉ điểm vài đường vân mờ", "trang", { faces: 4 }],
    ["39204", "39204", "Xám nhạt ấm, vân li ti", "xam", { faces: 4 }],
    ["39205", "39205", "Kem hồng nhạt, sáng phòng", "kem", { faces: 4 }],
    ["39206", "39206", "Nâu cà phê, vân chìm", "nau", { faces: 4 }],
    ["39207", "39207", "Trắng kem vân sọc dọc, kéo cao trần nhà khi ốp đứng", "trang", { faces: 4 }],
    ["39208", "39208", "Xám khói, vân mây rõ", "xam", { faces: 3 }],
  ]),
  ...tilesOf("Vitto", "Vitto Signature", 60, 120, "mo", "Mờ mịn (Matt Baby Skin)", [["Xương gạch", "Ultra Porcelain"]], [
    ["39001", "39001", "Trắng mờ, vân xám thưa. Sáng phòng mà không loá", "trang", { faces: 4, rooms: [["rooms/39001-bath", "Phòng tắm có bồn ngâm ốp lát gạch 39001"], ["rooms/39001-wc", "Phòng vệ sinh ốp lát gạch 39001"]] }],
    ["39002", "39002", "Trắng mờ, vân xám đậm bản lớn", "trang", { faces: 4, rooms: [["rooms/39002-bar", "Bếp mở ốp tường gạch 39002"], ["rooms/39002-sofa", "Phòng khách ốp tường gạch 39002"]] }],
    ["39003", "39003", "Trắng mờ, vân chéo mảnh có ánh vàng", "trang", { faces: 3, rooms: [["rooms/39003-bath", "Phòng tắm ốp gạch 39003"], ["rooms/39003-lobby", "Sảnh ngồi chờ ốp gạch 39003"]] }],
    ["39005", "39005", "Xám mờ, vân trắng mảnh như đá tự nhiên", "xam", { faces: 3, rooms: [["rooms/39005-bath", "Phòng tắm ốp gạch 39005"], ["rooms/39005-cafe", "Góc cà phê ốp gạch 39005"]] }],
  ]),
  ...tilesOf("Vitto", "Vitto Signature", 60, 120, "san", "Mờ sần (Matt Relief)", [["Xương gạch", "Ultra Porcelain"], ["Độ dày", "10 mm"]], [
    ["39103", "39103", "Be cát, mặt nhám nhẹ", "kem", { faces: 3 }],
    ["39104", "39104", "Kem vân cát chạy ngang", "kem", { faces: 3 }],
    ["39105", "39105", "Xám bê tông có rỗ nhẹ", "xam", { faces: 4 }],
    ["39106", "39106", "Xám sáng kiểu xi măng quét tay", "xam", { faces: 3 }],
    ["39107", "39107", "Xám đậm kiểu xi măng quét tay", "xam", { faces: 3 }],
  ]),
  ...tilesOf("Vitto", "Vitto Matt Comfort", 60, 120, "mo", "Mờ mịn (Matt Comfort)", [["Xương gạch", "Ultra Porcelain BIa"]], [
    ["39051", "39051", "Kem sáng, hạt mịn", "kem", { faces: 3 }],
    ["39052", "39052", "Xám nâu, vân loang nhẹ", "xam", { faces: 3 }],
    ["39053", "39053", "Trắng ngà, chấm hạt terrazzo nhỏ", "trang", { faces: 3 }],
    ["39054", "39054", "Xám sáng trơn", "xam", { faces: 3 }],
    ["39055", "39055", "Xám nâu trơn", "xam", { faces: 3 }],
    ["39057", "39057", "Xám nhạt, vân mờ", "xam", { faces: 3 }],
  ]),
  ...tilesOf("Perfetto", "Perfetto Matt Comfort", 60, 120, "mo", "Mờ mịn (Matt Comfort)", [["Xương gạch", "Ultra Porcelain BIa"]], [
    ["32051", "32051", "Kem nhạt trơn", "kem", { faces: 3 }],
    ["32052", "32052", "Trắng ngà trơn", "trang", { faces: 3 }],
    ["32053", "32053", "Kem đào, hạt mịn", "kem", { faces: 3 }],
    ["32054", "32054", "Xám đá, hạt mịn", "xam", { faces: 3 }],
    ["32055", "32055", "Kem hồng, vân loang", "kem", { faces: 3 }],
  ]),
  ...tilesOf("Perfetto", "Perfetto Diamond", 60, 120, "bong", "Siêu bóng (Diamond Super Glossy)", [["Xương gạch", "Ultra Porcelain BIa"]], [
    ["32132", "32132", "Xám sáng, vân đá chạy chéo", "xam", { faces: 4 }],
    ["32133", "32133", "Kem vàng, vân đá mảnh", "kem", { faces: 6 }],
    ["32134", "32134", "Trắng xám, vân đá mảnh", "trang", { faces: 6 }],
  ]),
  ...tilesOf("Amygres", "Pietra 2.0", 40, 80, "bong", "Bóng (Polished)", [["Xương gạch", "Porcelain"]], [
    ["21a4803426", "Pietra 2.0 Silver", "Bạc ánh xám, vân trắng mảnh. Mã 21.A.480.3426", "xam", { rooms: [["rooms/pietra-silver", "Phòng khách ốp lát gạch Pietra 2.0 Silver"]] }],
    ["21a4803427", "Pietra 2.0 Ivory", "Trắng ngà, vân mảnh. Mã 21.A.480.3427", "kem", { rooms: [["rooms/pietra-ivory", "Phòng ăn ốp gạch Pietra 2.0 Ivory"]] }],
  ]),
  ...tilesOf("Amygres", "Peace", 40, 80, "mo", "Mờ mịn (Matt)", [["Xương gạch", "Porcelain"]], [
    ["21a4803013", "Peace Bianco", "Trắng mờ, vân rất nhẹ. Mã 21.A.480.3013", "trang", { rooms: [["rooms/peace-bianco", "Bếp ăn lát gạch Peace Bianco"]] }],
    ["21a4803014", "Peace Granite", "Xám granite mờ. Mã 21.A.480.3014", "xam", { rooms: [["rooms/peace-granite", "Phòng khách ốp tường gạch Peace Granite"]] }],
  ]),
  ...tilesOf("Lorenzo Bernini", "Ultrasoft Silvex", 40, 80, "mo", "Mờ mịn (Soft Sprayed Matt)", [["Xương gạch", "Porcelain"], ["Độ dày", "9 mm"], ["Men", "Vi mịn, kháng khuẩn"]], [
    ["21b4803095", "21.B.480.3095", "Trắng xám dịu, men vi mịn kháng khuẩn của Amy Grupo", "trang", { rooms: [["rooms/bernini-living", "Phòng khách lát gạch Lorenzo Bernini Ultrasoft Silvex"]] }],
  ]),
  ...tilesOf("Novocera", "Đá phiến Nail", 30, 60, "san", "Mờ sần (Matt, chống trượt R10)", [["Xương gạch", "Porcelain"], ...novocera, ["Độ dày", "9 mm"]], [
    ["nail-09", "Nail 09", "Đá phiến cam đất, xám xanh. Chống trượt R10 nên lát được sân và nhà tắm", "cam", { faces: 4, rooms: nail09 }],
    ["nail-art-09", "Nail Art 09", "Cùng tông Nail 09, mặt chia mảng như xếp đá", "cam", { faces: 4, rooms: nail09.slice(0, 3) }],
    ["nail-decor-09", "Nail Decor 09", "Viên điểm cho Nail 09, chia hai mảng ngang một mảng lớn", "cam", { faces: 4, rooms: nail09.slice(2, 5) }],
    ["nail-01", "Nail 01", "Đá phiến xám xanh loang cam. Chống trượt R10", "cam", { faces: 4, rooms: nail01 }],
    ["nail-art-01", "Nail Art 01", "Cùng tông Nail 01, mặt chia mảng như xếp đá", "cam", { faces: 4, rooms: nail01 }],
    ["nail-decor-01", "Nail Decor 01", "Viên điểm cho Nail 01", "cam", { faces: 4, rooms: nail01.slice(0, 2) }],
  ]),
  ...tilesOf("nhập khẩu", "Khổ lớn", 120, 120, "bong", "Siêu bóng (High Glossy)", [], [
    ["golden-onyx", "Golden Onyx", "Mây trắng xám, viền vàng cam. Một mặt vân duy nhất", "trang", { faces: 1 }],
  ]),
];

/* ---------- Thiết bị ---------- */
type Item = Omit<Product, "category" | "gallery"> & { gallery?: Product["gallery"] };
const of = (category: CategoryId, items: Item[]): Product[] => items.map((i) => ({ gallery: [], ...i, category }));

const comboNote: [string, string] = ["Hình thức", "Bán trọn bộ, giá đã gồm khuyến mại"];

const bath = of("thiet-bi-ve-sinh", [
  { slug: "combo-american-standard-loven", name: "Combo 5 món American Standard và Loven", code: "Combo Loven", brand: "American Standard, Loven", group: "Combo phòng tắm", image: "promo/loven", brief: "Bồn cầu, chậu, vòi, sen cây, gương LED", intro: "Đủ bộ cho một phòng tắm: bồn cầu liền khối xả xoáy kép, sen cây và gương LED.", price: 12990000, oldPrice: 23100000, gift: "Xịt inox Zumy ZQ011, trị giá 406.000 đ", specs: [["Bồn cầu liền khối", "Loven VF-1863, xả xoáy kép"], ["Chậu lavabo treo tường", "Loven VF-0262"], ["Vòi lavabo", "Loven WF-1M01"], ["Sen tắm cây", "WF-1M72"], ["Gương LED đứng", "50 × 70 cm"], comboNote] },
  { slug: "combo-toto", name: "Combo 6 món TOTO", code: "Combo TOTO", brand: "TOTO", group: "Combo phòng tắm", image: "promo/toto", brief: "Bồn cầu, chậu, vòi nóng lạnh, sen tắm, gương", intro: "Trọn bộ TOTO cho phòng tắm gia đình.", price: 11650000, oldPrice: 14570000, gift: "Xịt Zumy ZQ011, trị giá 406.000 đ", specs: [["Bồn cầu", "TOTO CS326DT3"], ["Chậu treo tường", "TOTO LHT333C"], ["Vòi lavabo nóng lạnh", "TOTO TLS103A0V"], ["Sen tắm", "TOTO TBS04302V"], ["Bát sen tay", "TOTO TBW09000V"], ["Gương tráng bạc", "50 × 70 cm, dày 5 mm"], comboNote] },
  { slug: "combo-inax", name: "Combo 6 món INAX", code: "Combo INAX", brand: "INAX", group: "Combo phòng tắm", image: "bath/ac-969vn", brief: "Bồn cầu một khối, chậu, vòi, sen, gương, vòi xịt", intro: "Trọn bộ INAX với bồn cầu một khối AC-969VN.", price: 10269000, oldPrice: 14141000, specs: [["Bồn cầu một khối", "INAX AC-969VN"], ["Sen tắm", "INAX BFV-1403S-3C"], ["Chậu lavabo", "INAX L-289V/L-288VC"], ["Vòi lavabo", "INAX LFV-1112S"], ["Gương tráng bạc", "50 × 70 cm, dày 5 mm"], ["Vòi xịt", "INAX CFV-102A"], comboNote], gallery: [{ photo: "bath/bfv-1403s", alt: "Sen tắm INAX BFV-1403S-3C" }, { photo: "bath/l-289v", alt: "Chậu lavabo INAX L-289V" }, { photo: "bath/lfv-1112s", alt: "Vòi lavabo INAX LFV-1112S" }, { photo: "bath/cfv-102a", alt: "Vòi xịt INAX CFV-102A" }] },
  { slug: "bon-cau-inax-ac-969vn", name: "Bồn cầu một khối INAX AC-969VN", code: "AC-969VN", brand: "INAX", group: "Bồn cầu", image: "bath/ac-969vn", brief: "Liền khối, dễ lau", intro: "Thân liền khối, không có khe giữa két nước và bệ nên dễ lau.", price: 4790000, specs: [["Thương hiệu", "INAX"], ["Mã", "AC-969VN"], ["Kiểu", "Một khối"]] },
  { slug: "chau-inax-l-289v", name: "Chậu lavabo INAX L-289V/L-288VC", code: "L-289V/L-288VC", brand: "INAX", group: "Chậu lavabo", image: "bath/l-289v", brief: "Treo tường, chân lửng", intro: "Chậu treo tường kèm chân lửng che ống thoát.", price: 1690000, specs: [["Thương hiệu", "INAX"], ["Mã", "L-289V/L-288VC"], ["Kiểu", "Treo tường, chân lửng"]] },
  { slug: "voi-inax-lfv-1112s", name: "Vòi lavabo INAX LFV-1112S", code: "LFV-1112S", brand: "INAX", group: "Sen vòi", image: "bath/lfv-1112s", brief: "Tay gạt đơn", intro: "Vòi chậu tay gạt đơn.", price: 1490000, specs: [["Thương hiệu", "INAX"], ["Mã", "LFV-1112S"], ["Kiểu", "Tay gạt đơn"]] },
  { slug: "sen-inax-bfv-1403s", name: "Sen tắm INAX BFV-1403S-3C", code: "BFV-1403S-3C", brand: "INAX", group: "Sen vòi", image: "bath/bfv-1403s", brief: "Gắn tường, kèm bát sen tay", intro: "Củ sen gắn tường, kèm dây và bát sen cầm tay.", price: 2490000, specs: [["Thương hiệu", "INAX"], ["Mã", "BFV-1403S-3C"], ["Kiểu", "Gắn tường"]] },
  { slug: "voi-xit-inax-cfv-102a", name: "Vòi xịt INAX CFV-102A", code: "CFV-102A", brand: "INAX", group: "Phụ kiện", image: "bath/cfv-102a", brief: "Kèm dây và gá treo", intro: "Vòi xịt vệ sinh, kèm dây, gá treo và vít.", price: 399000, specs: [["Thương hiệu", "INAX"], ["Mã", "CFV-102A"]] },
  { slug: "guong-trang-bac-50x70", name: "Gương tráng bạc 50 × 70 cm", code: "Gương 50 × 70", brand: "Thể Oanh", group: "Phụ kiện", image: "bath/guong-50x70", brief: "Dày 5 mm", intro: "Gương tráng bạc bo góc, có trong các combo phòng tắm.", price: 350000, specs: [["Kích thước", "50 × 70 cm"], ["Độ dày", "5 mm"]] },
]);

const kitchen = of("thiet-bi-bep", [
  { slug: "may-rua-bat-grandx-sms8gx89b", name: "Máy rửa bát Grand X SMS8GX89B", code: "SMS8GX89B", brand: "Grand X", group: "Máy rửa bát", image: "kitchen/sms8gx89b", brief: "16 bộ, 10 chương trình rửa", intro: "Đặt độc lập hoặc âm tủ. Ba giàn rửa cơ động và một giỏ để đũa, sấy khí tươi.", price: 30180000, specs: [["Dung tích", "16 bộ bát đĩa"], ["Chương trình rửa", "10"], ["Độ ồn", "≤ 43 dB"], ["Nước mỗi lần rửa", "Khoảng 9 lít"], ["Điện mỗi lần rửa", "Khoảng 0,8 kWh"], ["Kích thước", "605 × 600 × 775/805 mm"], ["Khoét âm tủ", "610 × 610 × 780/810 mm"], ["Sản xuất", "Thái Lan"], ["Bảo hành", "Motor 7 năm, máy 4 năm"]], gallery: [{ photo: "kitchen/sms8gx89b-scene", alt: "Ba giàn rửa của máy rửa bát Grand X SMS8GX89B" }] },
  { slug: "may-rua-bat-kocher-x15s", name: "Máy rửa bát Köcher X15S", code: "X15S", brand: "Köcher", group: "Máy rửa bát", image: "kitchen/kocher-x15s", brief: "17 bộ, 3 giàn rửa Full Size", intro: "Sức chứa 17 bộ, màn hình điều khiển tiếng Việt và sấy tùy chỉnh.", price: 13990000, specs: [["Dung tích", "17 bộ bát đĩa"], ["Giàn rửa", "3 giàn Full Size"], ["Điều khiển", "Tiếng Việt"]], gallery: [{ photo: "kitchen/kocher-x15s-closed", alt: "Máy rửa bát Köcher X15S đóng cửa" }] },
  { slug: "bep-tu-grandx-gx-ip876jp", name: "Bếp từ Grand X GX IP876JP", code: "GX IP876JP", brand: "Grand X", group: "Bếp từ", image: "kitchen/gx-ip876jp", brief: "2 vùng nấu, kính Schott Ceran", intro: "Hai vùng nấu, mỗi vùng Booster tới 3000 W, 15 mức công suất.", price: 21180000, specs: [["Vùng nấu", "2"], ["Mặt kính", "Schott Ceran vát 4 cạnh"], ["Công suất mỗi vùng", "2100 W, Booster 3000 W"], ["Tổng công suất tối đa", "3700 W"], ["Kích thước", "730 × 430 × 60 mm"], ["Khoét đá", "655 × 360 mm"], ["Sản xuất", "Malaysia"], ["Bảo hành", "5 năm"]], gallery: [{ photo: "kitchen/gx-ip876jp-scene", alt: "Bếp từ Grand X GX IP876JP trên mặt đá" }] },
  { slug: "may-hut-mui-grandx-h70t81", name: "Máy hút mùi Grand X H70T81/H90T81 Luxury", code: "GX H70T81, GX H90T81", brand: "Grand X", group: "Máy hút mùi", image: "kitchen/gx-h70t81", brief: "Áp tường, khổ 70 hoặc 90 cm", intro: "Cảm ứng vẫy tay, 5 tốc độ, động cơ biến tần. Giá cho khổ 70 cm; khổ 90 cm là 12.180.000 đ.", price: 11690000, specs: [["Công suất hút", "± 1150 m³/h"], ["Độ ồn", "± 42 dB"], ["Động cơ", "Smart Inverter BLDC 90 W"], ["Ống thoát", "Ø 150 mm"], ["Kích thước", "700/900 × 420 × 459-839 mm"], ["Bảo hành", "Motor 4 năm, máy 3 năm"]], gallery: [{ photo: "kitchen/gx-h70t81-scene", alt: "Máy hút mùi Grand X T81 lắp trên tường đá" }] },
  { slug: "chau-rua-grandx-gx8050sv", name: "Chậu rửa Grand X GX8050SV Volcano", code: "GX8050SV", brand: "Grand X", group: "Chậu và vòi rửa", image: "kitchen/gx8050sv", brief: "1 hố, inox SUS304", intro: "Một hố rộng, mặt Volcano chống xước. Kèm rổ inox, chậu con và siphon.", price: 7980000, specs: [["Chất liệu", "Inox SUS304 Posco"], ["Kích thước", "800 × 500 × 220 mm"], ["Cắt đá lắp âm", "758 × 465 mm, góc R25"], ["Cắt đá lắp dương", "770 × 470 mm"], ["Độ dày", "Thành 3,5 mm, thân 0,95 mm"], ["Bảo hành", "10 năm"]], gallery: [{ photo: "kitchen/gx8050sv-scene", alt: "Chậu rửa Grand X GX8050SV đang dùng" }] },
  { slug: "voi-rua-grandx-gxf05", name: "Vòi rửa bát Grand X GXF05 Dual Spray", code: "GXF05", brand: "Grand X", group: "Chậu và vòi rửa", image: "kitchen/gxf05", brief: "Rút dây, 2 chế độ phun", intro: "Vòi nóng lạnh, đầu vòi rút ra được, hai chế độ phun.", price: 3080000, specs: [["Chất liệu", "SUS304, mạ PVD Chrome"], ["Đường nước", "Nóng và lạnh"], ["Chiều cao", "430 mm"], ["Tầm vươn", "220 mm"], ["Van trộn", "Ceramic 35 mm"]], gallery: [{ photo: "kitchen/gxf05-scene", alt: "Vòi rửa bát Grand X GXF05 lắp trên chậu" }] },
]);

/** Giá đèn ước theo đèn ốp trần pha lê cùng cỡ, cần Thể Oanh duyệt. */
const lampPrice: Record<string, number> = { "yn-1080": 1650000, "yn-729": 1590000, "yn-718": 1450000, "yn-717": 1450000, "yn-716": 1490000, "yn-715": 1890000, "yn-04": 1690000, "yn-03": 1550000, "yn-02": 1550000, "yn-01": 1590000 };
const lampRows: [string, string, string][] = [["yn-1080", "YN 1080/500", "Hoa xanh"], ["yn-729", "YN 729/500", "Hoa vàng khung vuông"], ["yn-718", "YN 718/500", "Thuyền buồm"], ["yn-717", "YN 717/500", "Lông vũ"], ["yn-716", "YN 716/500", "Hoa sen"], ["yn-715", "YN 715/600", "Khung vuông nhiều lớp"], ["yn-04", "YN 04/500", "Cánh hoa hai tầng"], ["yn-03", "YN 03/500", "Hoa sáu cánh"], ["yn-02", "YN 02/500", "Hoa xoáy"], ["yn-01", "YN 01/500", "Ô trám nút vàng"]];
const lamps = of("den-trang-tri", lampRows.map(([key, code, look]) => ({
  slug: `den-op-tran-${key}`, name: `Đèn LED ốp trần ${code}`, code, brand: "Thể Oanh", group: code.endsWith("600") || code.includes("729") ? "Mặt vuông" : "Mặt tròn", image: `lamp/${key}` as PhotoName,
  price: lampPrice[key], brief: look, intro: `Mặt đèn họa tiết ${look.toLowerCase()}, khung hợp kim, viền pha lê.`,
  specs: [["Loại", "Đèn LED ốp trần"], ["Chất liệu", "Hợp kim, pha lê"], ["Mã", code]] as [string, string][],
})));

export const products: Product[] = [...tileProducts, ...bath, ...kitchen, ...lamps];
export const tileSizes = ["30×60", "40×80", "60×120", "80×160", "120×120"];
export const bySlug = (slug: string) => products.find((p) => p.slug === slug);
export const inCategory = (id: CategoryId) => products.filter((p) => p.category === id);

/** Mẫu lên trang chủ: chọn để thấy đủ khổ gạch, bề mặt và loại thiết bị. */
const featured = ["gach-3618", "gach-pearl-onyx", "gach-nail-09", "gach-39206", "gach-3629", "gach-grosero-beige", "gach-39005", "gach-golden-onyx"];
export const homePicks = [...featured.map((s) => bySlug(s)!), ...products.filter((p) => p.category !== "gach-op-lat")];
