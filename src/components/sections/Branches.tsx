import { PinIcon } from "@/components/icons";
import { Photo } from "@/components/ui/Photo";
import { branches, mapEmbed, mapRoute } from "@/data/site";

export function Branches() {
  return (
    <section id="co-so" className="gutter bg-white py-18 wide:py-32">
      <h2 data-split className="display text-title">Hai cơ sở tại Mỹ Đức</h2>
      <div className="mt-9 grid gap-14 wide:mt-14 wide:grid-cols-2 wide:gap-8">
        {branches.map((b) => (
          <article key={b.id}>
            <div data-lay className="relative aspect-[1.9] overflow-clip rounded-2xl"><Photo name={b.photo} alt={`Mặt tiền ${b.name}`} sizes="(min-width: 1024px) 44vw, 92vw" /></div>
            <h3 className="display mt-6 text-head">{b.name}</h3>
            <p className="mt-2 flex max-w-[52ch] gap-2.5 text-pretty wide:min-h-14"><PinIcon className="mt-0.5 size-5.5 shrink-0 text-blue" />{b.address}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={`tel:${b.phone}`} className="btn">Gọi {b.phoneDisplay}</a>
              <a href={mapRoute(b.query)} target="_blank" rel="noreferrer" className="btn btn-line text-blue hover:bg-mist">Chỉ đường</a>
            </div>
            <iframe src={mapEmbed(b.query)} title={`Bản đồ ${b.name}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="mt-6 h-72 w-full rounded-2xl border-0 bg-mist wide:h-[24rem]" />
          </article>
        ))}
      </div>
    </section>
  );
}
