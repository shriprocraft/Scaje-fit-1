import Image from "next/image";
import { Shirt } from "lucide-react";
import { facilities, type Facility } from "@/data/facilities";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function PhotoTile({ item, className, sizes }: { item: Facility; className?: string; sizes: string }) {
  return (
    <Reveal className={className}>
      <article className="zoom relative h-full overflow-hidden rounded-[1.75rem] bg-(--charcoal)">
        <Image src={item.image} alt={item.alt} fill sizes={sizes} className="photo" />
        <div className="absolute right-3 bottom-3 left-3 max-w-sm rounded-2xl bg-white/93 p-4">
          <h3 className="text-lg leading-tight font-semibold tracking-tight">{item.title}</h3>
          <p className="mt-1 text-[0.8125rem] leading-relaxed text-(--grey)">{item.text}</p>
        </div>
      </article>
    </Reveal>
  );
}

export function Facilities() {
  const { equipment, strength, cardio, changing, bathroom, training, more } = facilities;
  return (
    <section id="facilities" className="wrap pb-24 sm:pb-32">
      <SectionHead label="Inside SCAJE FIT" title="Everything you need to train better.">
        Thoughtfully equipped spaces and essential amenities to make every workout comfortable, effective and rewarding.
      </SectionHead>

      <div className="grid auto-rows-[18rem] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PhotoTile item={equipment} className="sm:col-span-2 lg:row-span-2" sizes="(min-width:1024px) 600px, 100vw" />
        <PhotoTile item={strength} className="lg:row-span-2" sizes="(min-width:1024px) 300px, 50vw" />
        <PhotoTile item={cardio} className="lg:row-span-2" sizes="(min-width:1024px) 300px, 50vw" />

        <Reveal>
          <article className="flex h-full flex-col justify-between rounded-[1.75rem] bg-(--ink) p-6 text-white">
            <span className="grid size-14 place-content-center rounded-full border border-white/25">
              <Shirt aria-hidden className="size-6" />
            </span>
            <div>
              <h3 className="text-2xl leading-tight font-semibold tracking-tight">{changing.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">{changing.text}</p>
            </div>
          </article>
        </Reveal>
        <PhotoTile item={bathroom} sizes="(min-width:1024px) 300px, 50vw" />
        <PhotoTile item={training} className="sm:col-span-2" sizes="(min-width:1024px) 600px, 100vw" />
      </div>

      <ul className="mt-4 grid gap-4 md:grid-cols-3">
        {more.map((item) => (
          <li key={item.title} className="rounded-[1.75rem] bg-white p-6">
            <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-(--grey)">{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
