import Image from "next/image";
import { EnquiryForm } from "./EnquiryForm";
import { Reveal } from "./Reveal";

export function MembershipEnquiry() {
  return (
    <section id="contact" className="wrap">
      <div className="on-dark relative overflow-hidden rounded-[2rem] bg-(--ink) p-3 text-white sm:p-6">
        <Image src="/images/membership.jpg" alt="Woman pressing a barbell overhead inside a training rack" fill sizes="(min-width:1280px) 1216px, 100vw" className="photo opacity-40" />
        <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
          <Reveal className="px-3 pt-8 lg:py-10 lg:pl-8">
            <p className="label">Start your journey</p>
            <h2 className="mt-6 text-[clamp(2.6rem,5.8vw,4.75rem)] leading-[1.02] font-semibold tracking-[-0.045em]">
              Your stronger chapter starts here.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-white/85">
              One decision can change your routine. One workout can start your transformation. Find your nearest SCAJE FIT and take
              the first step.
            </p>
          </Reveal>
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
