import Image from "next/image";
import { Reveal } from "./Reveal";

export function Introduction() {
  return (
    <section id="about" className="wrap py-24 text-center sm:py-32">
      <Reveal>
        <p className="label">The SCAJE FIT experience</p>
        <h2 className="mx-auto mt-6 max-w-4xl text-[clamp(2.4rem,6.6vw,5.25rem)] leading-[1.06] font-semibold tracking-[-0.045em]">
          Fitness that{" "}
          <span className="relative inline-block h-[0.74em] w-[1.7em] overflow-hidden rounded-full align-baseline">
            <Image src="/images/intro.jpg" alt="" fill sizes="160px" className="photo" />
          </span>{" "}
          moves you forward.
        </h2>
        <div className="mx-auto mt-8 max-w-xl space-y-3 text-base leading-relaxed text-(--grey)">
          <p>Your fitness journey deserves the right environment.</p>
          <p>
            From strength training to everyday conditioning, SCAJE FIT brings together modern equipment, essential facilities and
            a motivating atmosphere.
          </p>
          <p className="font-semibold text-(--ink)">Train with purpose. Progress with consistency.</p>
        </div>
      </Reveal>
    </section>
  );
}
