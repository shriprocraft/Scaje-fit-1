import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const tall = [
  { n: "02", title: "Improve endurance", text: "Build stamina and support overall cardiovascular fitness.", src: "/images/endurance.jpg", alt: "Athlete working with battle ropes" },
  { n: "03", title: "Stay consistent", text: "Create sustainable fitness habits that support long-term progress.", src: "/images/consistency.jpg", alt: "Running shoes climbing a flight of stone steps" },
];

export function FitnessLifestyle() {
  return (
    <section className="wrap pb-24 sm:pb-32">
      <SectionHead label="A healthier you" title="Make every workout count.">
        Whether your goal is building muscle, improving endurance, managing weight or developing a healthier lifestyle, your
        progress starts with consistency.
      </SectionHead>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[2.4fr_1fr_1fr]">
        <Reveal className="sm:col-span-2 lg:col-span-1">
          <article className="zoom grid h-full gap-4 rounded-[1.75rem] bg-white p-3 sm:grid-cols-2">
            <div className="relative min-h-80 overflow-hidden rounded-2xl">
              <Image src="/images/dumbbell-row.jpg" alt="Woman doing a one-arm dumbbell row" fill sizes="(min-width:1024px) 360px, 100vw" className="photo" />
            </div>
            <div className="flex flex-col p-3 sm:py-5">
              <span aria-hidden className="mb-auto grid size-16 place-content-center rounded-full border border-[#ddd] text-lg font-semibold">01</span>
              <h3 className="mt-8 text-4xl leading-none font-semibold tracking-tight">Build strength</h3>
              <p className="mt-4 text-sm leading-relaxed text-(--grey)">Develop physical strength through consistent resistance training.</p>
              <a href="#contact" className="pill pill-dark mt-6 w-fit">
                Start training <ArrowUpRight aria-hidden />
              </a>
            </div>
          </article>
        </Reveal>

        {tall.map((item, i) => (
          <Reveal key={item.n} delay={0.08 * (i + 1)}>
            <article className="zoom relative h-full min-h-[26rem] overflow-hidden rounded-[1.75rem] bg-(--ink) text-white">
              <Image src={item.src} alt={item.alt} fill sizes="(min-width:1024px) 280px, 50vw" className="photo opacity-80" />
              <span aria-hidden className="absolute top-4 left-4 grid size-12 place-content-center rounded-full bg-white text-sm font-semibold text-(--ink)">{item.n}</span>
              <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-black/70 p-4">
                <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">{item.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
