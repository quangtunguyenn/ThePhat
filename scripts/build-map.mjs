/**
 * Dựng nền bản đồ xe đón từ OpenStreetMap (ODbL): dữ liệu Overpass và tuyến đường OSRM → public/images/ban-do.svg và src/data/pickup.json.
 * Chạy: node scripts/build-map.mjs <thư mục chứa roads.json, water.json, east.json, r1..r6.json>
 */
import { readFileSync, writeFileSync } from "node:fs";
const dir = process.argv[2];
const read = (f) => JSON.parse(readFileSync(`${dir}/${f}.json`, "utf8"));

// 11 đơn vị = 1 km; điểm giữa hai cơ sở nằm ở (400, 390)
const K = 11, W = 1300, H = 780;
const xy = (lon, lat) => [400 + (lon - 105.709) * 104 * K, 390 - (lat - 20.72) * 110.7 * K];
const n = (v) => Math.round(v * 10) / 10;

/** Bỏ bớt điểm (Douglas-Peucker) để file nhẹ mà nét vẽ không đổi. */
function thin(p, tol) {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p.at(-1)];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1e-9;
  let worst = 0, at = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = len < 1e-6 ? Math.hypot(p[i][0] - a[0], p[i][1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / len;
    if (d > worst) [worst, at] = [d, i];
  }
  return worst <= tol ? [a, b] : [...thin(p.slice(0, at + 1), tol).slice(0, -1), ...thin(p.slice(at), tol)];
}
/** Nối các đoạn OSM liền nhau thành nét dài. */
function chain(lines) {
  const key = (p) => p.map((v) => v.toFixed(2)).join();
  const starts = new Map();
  lines.forEach((l) => starts.set(key(l[0]), [...(starts.get(key(l[0])) ?? []), l]));
  const used = new Set(), ends = new Set(lines.map((l) => key(l.at(-1)))), out = [];
  for (const l of [...lines.filter((l) => !ends.has(key(l[0]))), ...lines]) {
    if (used.has(l)) continue;
    const run = [...l];
    used.add(l);
    for (let next; (next = starts.get(key(run.at(-1)))?.find((x) => !used.has(x))); ) { used.add(next); run.push(...next.slice(1)); }
    out.push(run);
  }
  return out;
}
const pad = 12;
const inside = (l) => l.some(([x, y]) => x > -pad && x < W + pad && y > -pad && y < H + pad);
const line = (e) => e.geometry.map((g) => xy(g.lon, g.lat));
const length = (l) => l.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - l[i][0], p[1] - l[i][1]), 0);
const d = (lines, tol, min, close = "") => lines.filter(inside).filter((l) => length(l) > min).map((l) => "M" + thin(l, tol).map((p) => p.map(n).join(" ")).join("L") + close).join("");

const east = read("east").elements;
const seen = new Set();
const all = [...read("roads").elements, ...east.filter((e) => e.tags.highway), ...read("water").elements, ...east.filter((e) => !e.tags.highway)].filter((e) => e.geometry && !seen.has(e.id) && seen.add(e.id));
const road = (...types) => chain(all.filter((e) => types.includes(e.tags.highway)).map(line));
const areas = all.filter((e) => e.tags.natural === "water").map((e) => e.geometry.map((g) => xy(g.lon, g.lat)));
const rivers = all.filter((e) => e.tags.waterway === "river");
const big = /Hồng|Đáy/;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="${d(areas, 0.35, 9, "Z")}" fill="#b9d2f6"/>
<path d="${d(chain(rivers.filter((e) => !big.test(e.tags.name ?? "")).map(line)), 0.6, 26)}" stroke="#c3d8f7" stroke-width="1.6"/>
<path d="${d(chain(rivers.filter((e) => big.test(e.tags.name ?? "")).map(line)), 0.4, 20)}" stroke="#b9d2f6" stroke-width="4"/>
<path d="${d(road("secondary"), 0.6, 9)}" stroke="#d6dceb" stroke-width="1.5"/>
<path d="${d(road("primary"), 0.5, 7)}" stroke="#c5cee4" stroke-width="2.2"/>
<path d="${d(road("trunk", "motorway"), 0.5, 7)}" stroke="#aab8dc" stroke-width="3"/>
</svg>`;
writeFileSync("public/images/ban-do.svg", svg);

const branches = { "Kinh Đào": [105.6984455, 20.7537067], "Tế Tiêu": [105.7204535, 20.686827] };
const places = [["Thanh Oai", 105.7679, 20.8552, "Kinh Đào"], ["Chương Mỹ", 105.6798, 20.929, "Kinh Đào"], ["Thường Tín", 105.8613, 20.8708, "Kinh Đào"], ["Ứng Hòa", 105.7716, 20.7353, "Tế Tiêu"], ["Phú Xuyên", 105.9134, 20.7377, "Tế Tiêu"], ["Chùa Hương", 105.7467, 20.618, "Tế Tiêu"]];
const at = (lon, lat) => xy(lon, lat).map(n);
writeFileSync("src/data/pickup.json", JSON.stringify({
  width: W, height: H, radius: 30 * K,
  branches: Object.entries(branches).map(([name, p]) => ({ name, at: at(...p) })),
  places: places.map(([name, lon, lat, to], i) => {
    const r = read(`r${i + 1}`).routes[0];
    return { name, to, at: at(lon, lat), km: Math.round(r.distance / 1000), minutes: Math.round(r.duration / 60), route: "M" + thin(r.geometry.coordinates.map((c) => xy(...c)), 0.4).map((p) => p.map(n).join(" ")).join("L") };
  }),
}, null, 1) + "\n");
console.log(Math.round(svg.length / 1024), "KB");
