import Image from "next/image";
import { branches } from "@/data/branches";
import { BranchActions } from "./BranchActions";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";

const SPANS = ["lg:col-span-7", "lg:col-span-5", "lg:col-span-5", "lg:col-span-7"];

export function Branches() {
  return (
    <section id="branches" className="wrap pb-24 sm:pb-32">
      <SectionHead label="Find your fitness space" title={<>Four locations.<br />One fitness mindset.</>}>
        Discover a SCAJE FIT location closer to your everyday routine.
      </SectionHead>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {branches.map((branch, i) => (
          <Reveal key={branch.id} className={`flex ${SPANS[i]}`} delay={(i % 2) * 0.08}>
            <article className="zoom flex w-full flex-col rounded-[1.75rem] bg-white p-3">
              <div className="relative h-64 overflow-hidden rounded-2xl sm:h-80">
                <Image src={branch.image} alt={branch.alt} fill sizes="(min-width:1024px) 700px, (min-width:768px) 50vw, 100vw" className="photo" />
                <span className="absolute top-3 left-3 rounded-full bg-black/65 px-2.5 py-1 text-[0.6875rem] font-medium text-white">
                  Representative photo
                </span>
                <div className="notch [--notch:#fff]">
                  <p className="rounded-xl bg-(--page) px-3 py-2 text-xs font-bold">{branch.area}</p>
                </div>
              </div>
              <div className="flex flex-1 flex-col px-3 pt-6 pb-3">
                <h3 className="text-3xl font-semibold tracking-tight">{branch.name}</h3>
                <p className="mt-1 text-sm font-semibold">{branch.area}, Coimbatore</p>
                <p className="mt-3 mb-6 max-w-md text-sm leading-relaxed text-(--grey)">{branch.description}</p>
                <div className="mt-auto">
                  <BranchActions branch={branch} />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
