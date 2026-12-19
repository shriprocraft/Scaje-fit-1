import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

function Tab({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 w-fit border-b-2 border-(--ink) pb-1 text-xs font-semibold">{children}</p>;
}

const supporting = [
  {
    tab: "Cardio & Fitness", title: "Move better.", imageFirst: true,
    text: "Improve stamina, endurance and cardiovascular fitness through dedicated cardio training.",
    src: "/images/cardio.jpg", alt: "Row of treadmills in a dimly lit cardio zone",
  },
  {
    tab: "Member Facilities", title: "Feel comfortable.", imageFirst: false,
    text: "Enjoy dedicated changing rooms, dressing spaces, bathroom facilities and a comfortable workout environment.",
    src: "/images/comfort.jpg", alt: "Bright, spacious gym interior with organised equipment",
  },
];

export function FeatureCards() {
  return (
    <section className="wrap pb-24 sm:pb-32">
      <SectionHead label="What defines us" title="Built for every fitness goal." />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr]">
        <Reveal className="flex flex-col md:col-span-2 lg:col-span-1">
          <Tab>Strength &amp; Conditioning</Tab>
          <article className="zoom relative min-h-[28rem] flex-1 overflow-hidden rounded-[1.75rem]">
            <Image src="/images/strength.jpg" alt="Long rack of dumbbells on a strength-training floor" fill sizes="(min-width:1024px) 600px, 100vw" className="photo" />
            <div className="absolute inset-x-4 top-4 max-w-sm rounded-2xl bg-white/93 p-5 sm:top-6 sm:left-6">
              <h3 className="text-3xl leading-none font-semibold tracking-tight">Train stronger.</h3>
              <p className="mt-3 text-sm leading-relaxed text-(--grey)">
                Build strength, develop muscles and improve physical performance with dedicated strength-training facilities.
              </p>
            </div>
            <a href="#contact" aria-label="Enquire about strength training" className="absolute bottom-4 left-4 grid size-12 place-content-center rounded-full bg-white transition-colors hover:bg-(--ink) hover:text-white">
              <ArrowUpRight aria-hidden className="size-5" />
            </a>
          </article>
        </Reveal>

        {supporting.map((card, i) => (
          <Reveal key={card.title} className="flex flex-col" delay={0.08 * (i + 1)}>
            <Tab>{card.tab}</Tab>
            <article className={`zoom flex flex-1 rounded-[1.75rem] bg-white p-3 ${card.imageFirst ? "flex-col" : "flex-col-reverse"}`}>
              <div className="relative min-h-56 flex-1 overflow-hidden rounded-2xl">
                <Image src={card.src} alt={card.alt} fill sizes="(min-width:1024px) 300px, 50vw" className="photo" />
              </div>
              <div className="px-2 py-5 text-center">
                <h3 className="text-2xl font-semibold tracking-tight">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-(--grey)">{card.text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
