import { LoopVideo } from "@/components/ui/LoopVideo";
import { Photo, type PhotoName } from "@/components/ui/Photo";
import { brands } from "@/data/site";

const stops: { photo: PhotoName; name: string; alt: string }[] = [
  { photo: "showroom/loi-gach", name: "Lối đi lát gạch khổ lớn", alt: "Lối đi trong showroom Thể Oanh lát sẵn nhiều mẫu gạch khổ lớn" },
  { photo: "showroom/phong-tam", name: "Phòng tắm dựng sẵn", alt: "Phòng tắm mẫu có bồn ngâm và sàn gạch hoa trong showroom" },
  { photo: "showroom/chau-voi", name: "Quầy chậu và vòi rửa", alt: "Quầy trưng bày chậu rửa và vòi rửa bát" },
  { photo: "showroom/den-chum", name: "Khu đèn trang trí", alt: "Đèn chùm pha lê và đèn đồng trong showroom" },
];
const facts = [
  ["2000 m²+", "diện tích trưng bày"],
  ["1000+", "mẫu gạch ốp lát"],
  ["1000+", "thiết bị phòng tắm"],
  ["50+", "mẫu tủ chậu lavabo"],
];

/** Ảnh và video đều quay tại showroom Thể Oanh. */
export function Showroom() {
  return (
    <section className="overflow-clip bg-mist pt-20 pb-20 wide:pt-32 wide:pb-28">
      <div className="gutter">
        <h2 data-ink className="display max-w-[21ch] text-[clamp(1.9rem,1.1rem+3.3vw,4.7rem)]">
          Gạch trên mạng nhìn khác gạch ngoài đời. Đến đây, bạn đứng hẳn lên mẫu gạch mình định lát.
        </h2>
      </div>

      {/* Ba cột cao bằng nhau: hai cột ảnh giãn theo, ô số liệu lấp trọn phần dưới video */}
      <div className="mt-12 wide:mt-20 wide:grid wide:grid-cols-[1fr_1.18fr_1fr] wide:gap-6 wide:px-(--gutter)">
        <Pair stops={stops.slice(0, 2)} />
        <div className="gutter flex flex-col gap-4 wide:gap-6 wide:px-0">
          <div data-lay className="relative aspect-2/3 overflow-clip rounded-2xl bg-navy">
            <LoopVideo src="/videos/showroom.mp4" poster="showroom/loi-toto" label="Đi một vòng showroom Thể Oanh" />
          </div>
          <dl className="grid grow grid-cols-2 gap-px overflow-clip rounded-2xl bg-white/25 text-white">
            {facts.map(([n, t]) => (
              <div key={t} className="flex flex-col-reverse justify-center bg-blue p-4 wide:px-[1.6vw] wide:py-4">
                <dt className="mt-1 text-sm leading-snug text-white/90 min-[1400px]:text-base">{t}</dt>
                <dd className="display text-[clamp(1.45rem,0.2rem+2vw,3rem)] whitespace-nowrap text-gold-soft">{n}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Pair stops={stops.slice(2)} />
        <ul className="mt-4 grid grid-cols-2 gap-4 px-(--gutter) wide:hidden">
          {stops.map((s) => <li key={s.photo} className="flex"><Stop {...s} /></li>)}
        </ul>
      </div>

      <div className="marquee-box mt-14 wide:mt-20" aria-label={`Hãng đang trưng bày: ${brands.join(", ")}`} role="img">
        <div aria-hidden="true" className="marquee flex w-max">
          {[0, 1].map((k) => (
            <ul key={k} className="flex shrink-0 items-center gap-12 pr-12 wide:gap-16 wide:pr-16">
              {brands.map((b) => <li key={b} className="display text-xl whitespace-nowrap text-ink/70 wide:text-[1.7rem]">{b}</li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

const Pair = (p: { stops: typeof stops }) => <div className="hidden flex-col gap-6 wide:flex">{p.stops.map((s) => <Stop key={s.photo} {...s} />)}</div>;

function Stop({ photo, name, alt }: (typeof stops)[number]) {
  return (
    <figure data-lay className="relative isolate aspect-[4/5] grow overflow-clip rounded-2xl">
      <Photo name={photo} alt={alt} sizes="(min-width: 1024px) 28vw, 46vw" />
      <figcaption className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgb(5_8_24/0.85),transparent)] px-4 pt-12 pb-3.5 leading-snug font-medium text-white wide:px-6 wide:pb-5">{name}</figcaption>
    </figure>
  );
}
