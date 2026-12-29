/**
 * Dựng ảnh cho web: photos-data/ (ảnh gốc của khách) → public/images/*.avif và src/data/image-sizes.json.
 *  - photos: ảnh Facebook của Thể Oanh; số đứng trước là số đầu tên file. Vùng cắt [x, y, rộng, cao] theo % ảnh gốc.
 *  - stills: khung hình cắt từ video showroom (6_1817854192876172.mp4), tên file là giây trong video.
 *  - tiles: nhiều mẫu gạch chỉ có ảnh chụp nghiêng trên poster. Bốn góc viên gạch (TL, TR, BR, BL) được nắn phẳng
 *    về đúng tỉ lệ thật, nên ảnh trên web là vân gạch thật, không phải ảnh minh hoạ.
 *  - web: ảnh sản phẩm từ trang của hãng (Vitto/Perfetto, Amygres, Grand X, INAX), để trong photos-data/web.
 * Chạy: npm run images            dựng tất cả (khoảng 4 phút)
 *       npm run images -- lamp/ 3618   chỉ dựng ảnh có tên chứa các chuỗi này
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

sharp.concurrency(2); // chừa CPU cho việc khác

const SRC = "photos-data";
const OUT = "public/images";
const WIDTHS = [480, 828, 1280, 1920]; // khớp deviceSizes trong next.config.ts và image-loader.ts

const photos = {
  "rooms/pearl-hall": [50], "rooms/pearl-dining": [51], "rooms/grosero-bath": [53], "rooms/grosero-living": [54], "rooms/grosero-bed": [56],
  "rooms/nail09-living": [41], "rooms/nail09-hall": [37], "rooms/nail09-garden": [39], "rooms/nail09-bath": [36], "rooms/nail09-dining": [40],
  "rooms/nail01-kitchen": [47], "rooms/nail01-court": [48], "rooms/nail01-yard": [49],
  "rooms/3618-shop": [61],
  "rooms/39003-lobby": [85, [0, 1, 96.5, 51]], "rooms/39003-bath": [90, [1.5, 1, 95, 51]], "rooms/39005-cafe": [86, [1.5, 1, 95, 51]], "rooms/39005-bath": [96, [1.5, 1, 95, 51]],
  "rooms/39001-bath": [91, [1.5, 1, 95, 51]], "rooms/39001-wc": [95, [1.5, 1, 95, 51]], "rooms/39002-bar": [93, [1.5, 1, 95, 51]], "rooms/39002-sofa": [94, [1.5, 1, 95, 51]],
  "rooms/bernini-living": [109, [0, 20, 100, 80]],
  "rooms/plan": [15, [0, 2.5, 79.3, 68]],
  "promo/toto": [2, [0, 14, 100, 59]], "promo/loven": [3, [0, 16.3, 100, 49]], "promo/grandx": [24, [0, 40.5, 100, 45]],
  "bath/guong-50x70": [1, [16.3, 60.6, 19.6, 15.6]],
  "kitchen/kocher-x15s": [31, [0, 12, 100, 72]], "kitchen/kocher-x15s-closed": [33, [0, 12, 100, 72]],
  ...Object.fromEntries(
    [["yn-1080", 0, 0], ["yn-729", 1, 0], ["yn-718", 0, 1], ["yn-717", 1, 1], ["yn-716", 0, 2], ["yn-715", 1, 2], ["yn-04", 0, 3], ["yn-03", 1, 3], ["yn-02", 0, 4], ["yn-01", 1, 4]]
      .map(([n, c, r]) => [`lamp/${n}`, [14, [c ? 55 : 14.5, [15.4, 31.3, 47.3, 63, 75.9][r], 31, [13.6, 13.4, 12.8, 10.3, 13][r]]]]),
  ),
};

const stills = {
  "showroom/sanh": ["1.1", [1, 0, 98, 82]], "showroom/quay": ["5.5", [8, 0, 92, 100]], "showroom/loi-toto": ["9.8"], "showroom/loi-gach": ["12"],
  "showroom/phong-tam": ["27.3"], "showroom/toto": ["42.7"], "showroom/bep": ["64.5", [1, 0, 98, 88]], "showroom/chau-voi": ["71.1"],
  "showroom/gach-am": ["97.2"], "showroom/phong-kinh": ["108"], "showroom/den-chum": ["117"],
  "showroom/cua-kinh-dao": ["132.5", [0, 6, 100, 35.5]], "showroom/cua-te-tieu": ["132.5", [0, 50.2, 100, 37]],
};

/** Ảnh gốc của hãng (photos-data/web), nét hơn ảnh cắt từ poster: [file, vùng cắt theo px hoặc %, tuỳ chọn]. */
const cell = (x, y, w, h) => ({ left: x + 9, top: y + 9, width: w - 18, height: h - 18 }); // một viên trong ảnh lát, bỏ đường ron
const web = {
  "bath/ac-969vn": ["ac-969vn.jpg", "trim"], "bath/bfv-1403s": ["bfv-1403s.png", "trim"], "bath/l-289v": ["l-289v.png", "trim"], "bath/lfv-1112s": ["lfv-1112s.png", "trim"], "bath/cfv-102a": ["cfv-102a.jpg", "white"],
  "kitchen/sms8gx89b": ["sms8gx89b.jpg", "trim"], "kitchen/gx-ip876jp": ["gx-ip876jp.jpg", "trim"], "kitchen/gx-h70t81": ["gx-h70t81.jpg", "trim"], "kitchen/gx8050sv": ["gx8050sv.jpg", "trim"], "kitchen/gxf05": ["gxf05.jpg", "trim"],
  "kitchen/sms8gx89b-scene": ["sms8gx89b-scene.jpg"], "kitchen/gx-ip876jp-scene": ["gx-ip876jp-scene.jpg", [0, 14, 100, 86]], "kitchen/gx-h70t81-scene": ["gx-h70t81-scene.jpg", [0, 12, 100, 88]], "kitchen/gx8050sv-scene": ["gx8050sv-scene.png", [0, 12, 100, 88]], "kitchen/gxf05-scene": ["gxf05-scene.jpg"],
  "rooms/peace-bianco": ["amy3013-1.jpg"], "rooms/peace-granite": ["amy3014-1.jpg"], "rooms/pietra-silver": ["amy3426-1.jpg"], "rooms/pietra-ivory": ["amy3427-3.jpg"],
  "tiles/21a4803013": ["amy3013-2.jpg", cell(750, 750, 750, 375)], "tiles/21a4803014": ["amy3014-2.jpg", cell(750, 750, 750, 375)],
  "tiles/21a4803426": ["amy3426.jpg", cell(500, 0, 500, 1000)], "tiles/21a4803427": ["amy3427-1.jpg", cell(500, 0, 500, 1000)],
  ...Object.fromEntries(readdirSync(`${SRC}/web/gach`).map((f) => [`tiles/${path.parse(f).name}`, [`gach/${f}`, "half"]])),
};

// Bốn góc viên gạch trên từng loại poster, theo tỉ lệ 0..1
const plate = [[0.075, 0.075], [0.92, 0.075], [0.92, 0.48], [0.075, 0.48]];
const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
const tiles = {
  "21b4803095": [107, [[0.342, 0.222], [0.638, 0.222], [0.638, 0.845], [0.342, 0.845]], [400, 800]],
  "nail-01": [46, plate, [1200, 600]], "nail-art-01": [44, plate, [1200, 600]], "nail-decor-01": [45, plate, [1200, 600]],
  "nail-09": [38, plate, [1200, 600]], "nail-art-09": [42, plate, [1200, 600]], "nail-decor-09": [35, plate, [1200, 600]],
  "pearl-onyx": [52, box(0.083, 0.24, 0.44, 0.44), [900, 900]], "grosero-beige": [55, box(0.099, 0.115, 0.367, 0.74), [700, 1400]],
  "golden-onyx": [112, [[0.25, 0.13], [0.765, 0.122], [0.778, 0.915], [0.248, 0.912]], [900, 900]],
};

/** Ma trận biến đổi phối cảnh từ hình vuông đơn vị sang tứ giác (Heckbert). */
function homography([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]) {
  const dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
  const d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
  return (u, v) => {
    const w = g * u + h * v + 1;
    return [((x1 - x0 + g * x1) * u + (x3 - x0 + h * x3) * v + x0) / w, ((y1 - y0 + g * y1) * u + (y3 - y0 + h * y3) * v + y0) / w];
  };
}

async function flatten(file, quad, [W, H]) {
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const at = homography(quad.map(([x, y]) => [x * w, y * h]));
  const out = Buffer.alloc(W * H * 3);
  for (let j = 0; j < H; j++)
    for (let i = 0; i < W; i++) {
      const [x, y] = at((i + 0.5) / W, (j + 0.5) / H);
      const x0 = Math.min(w - 2, Math.max(0, Math.floor(x))), y0 = Math.min(h - 2, Math.max(0, Math.floor(y))), fx = x - x0, fy = y - y0, p = (y0 * w + x0) * 3;
      for (let c = 0; c < 3; c++) {
        const top = data[p + c] * (1 - fx) + data[p + 3 + c] * fx, low = data[p + w * 3 + c] * (1 - fx) + data[p + w * 3 + 3 + c] * fx;
        out[(j * W + i) * 3 + c] = Math.max(0, Math.min(255, top * (1 - fy) + low * fy));
      }
    }
  return sharp(out, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer();
}

const files = readdirSync(`${SRC}/photos`);
const photo = (id) => path.join(SRC, "photos", files.find((f) => f.startsWith(`${id}_`)));
const SIZES = "src/data/image-sizes.json";
const only = process.argv.slice(2);
const sizes = only.length && existsSync(SIZES) ? JSON.parse(readFileSync(SIZES, "utf8")) : {};
const wanted = ([name]) => !only.length || only.some((o) => name.includes(o));

async function write(name, input, width, height) {
  mkdirSync(path.dirname(path.join(OUT, name)), { recursive: true });
  for (const size of WIDTHS.filter((_, i) => i === 0 || WIDTHS[i - 1] < width))
    await input.clone().resize({ width: size, withoutEnlargement: true }).avif({ quality: size > 828 ? 44 : 50, effort: 4 }).toFile(path.join(OUT, `${name}-${size}.avif`));
  sizes[name] = [width, height];
}
async function cut(name, file, [x, y, cw, ch] = [0, 0, 100, 100]) {
  const input = sharp(file);
  const { width: w, height: h } = await input.metadata();
  const left = Math.round((w * x) / 100), top = Math.round((h * y) / 100);
  const width = Math.min(w - left, Math.round((w * cw) / 100)), height = Math.min(h - top, Math.round((h * ch) / 100));
  await write(name, sharp(await input.extract({ left, top, width, height }).toBuffer()), width, height);
}

async function fromWeb(name, [file, mode]) {
  const src = `${SRC}/web/${file}`;
  if (Array.isArray(mode)) return cut(name, src, mode);
  let img = sharp(src).flatten({ background: "#fff" });
  if (mode === "trim") img = img.trim({ threshold: 12 });
  else if (mode === "white") img = img.linear(1.05, 0); // nền xám rất nhạt về trắng
  else if (mode === "half") {
    const { width, height } = await img.metadata();
    const w = Math.min(width, Math.round(height / 2));
    img = img.resize(w, w * 2, { fit: "cover" });
  } else if (mode) img = img.extract(mode);
  const { data, info } = await img.png().toBuffer({ resolveWithObject: true });
  await write(name, sharp(data), info.width, info.height);
}

const jobs = [
  ...Object.entries(web).filter(wanted).map(([n, how]) => () => fromWeb(n, how)),
  ...Object.entries(photos).filter(wanted).map(([n, [id, crop]]) => () => cut(n, photo(id), crop)),
  ...Object.entries(stills).filter(wanted).map(([n, [t, crop]]) => () => cut(n, `${SRC}/stills/v6_${t}.jpg`, crop ?? [1, 0.5, 98, 99])),
  ...Object.entries(tiles).filter(wanted).map(([n, [id, quad, size]]) => async () => write(`tiles/${n}`, sharp(await flatten(photo(id), quad, size)), ...size)),
];
// Vài việc một lúc để không chiếm hết CPU
const queue = jobs.values();
await Promise.all(Array.from({ length: 2 }, async () => { for (const job of queue) await job(); }));

// Chữ THỂ OANH tách nền từ logo gốc: chữ vàng có kênh đỏ cao, nền xanh và bóng đen thì không
const { data, info } = await sharp(`${SRC}/logo/logo.png`).extract({ left: 270, top: 1130, width: 1230, height: 320 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const word = Buffer.alloc(info.width * info.height * 4);
for (let i = 0; i < info.width * info.height; i++) {
  const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]], a = Math.max(0, Math.min(1, (r - 24) / 196));
  word.set([a ? Math.min(255, r / a) : 0, a ? Math.min(255, g / Math.max(a, 0.6)) : 0, a > 0.9 ? b : 60, Math.round(a * 255)], i * 4);
}
await sharp(word, { raw: { width: info.width, height: info.height, channels: 4 } }).trim().resize({ width: 520 }).webp({ quality: 90 }).toFile(`${OUT}/logo-chu.webp`);

// Ảnh xem trước khi chia sẻ link
await sharp(photo(50)).resize(1200, 630, { fit: "cover", position: "bottom" }).composite([{ input: Buffer.from('<svg width="1200" height="630"><rect width="430" height="630" fill="#1a3fd9"/></svg>') }, { input: await sharp("public/icon-512.png").resize(230).toBuffer(), left: 100, top: 110 }, { input: await sharp(`${OUT}/logo-chu.webp`).resize(330).toBuffer(), left: 50, top: 390 }]).jpeg({ quality: 84 }).toFile(`${OUT}/og.jpg`);

writeFileSync(SIZES, JSON.stringify(Object.fromEntries(Object.entries(sizes).sort()), null, 1) + "\n");
console.log(`Đã dựng ${Object.keys(sizes).length} ảnh`);
