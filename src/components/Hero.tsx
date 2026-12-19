import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroVideo } from "./HeroVideo";

const chip =
  "absolute rounded-md bg-white px-2.5 py-1 text-xs font-semibold tracking-normal whitespace-nowrap shadow-[0_6px_20px_rgb(0_0_0/0.08)] max-lg:hidden";

export function Hero() {
  return (
    <section id="home" className="wrap pt-4 sm:pt-6">
      <div className="rise text-center">
        <p className="label">Your fitness destination</p>
        <h1 className="mx-auto mt-4 text-[clamp(2.6rem,7.6vw,6rem)] leading-[0.98] font-semibold tracking-[-0.052em]">
          <span className="relative inline-block">
            Stronger Looks
            <span aria-hidden className={`${chip} top-[18%] -right-12 lg:-right-20`}>strength</span>
          </span>
          <br />
          <span className="relative inline-block">
            <span aria-hidden className={`${chip} top-[20%] -left-16 lg:-left-24`}>conditioning</span>
            Good on You.
            <span aria-hidden className={`${chip} -right-24 -bottom-2 lg:-right-28`}>consistency</span>
          </span>
        </h1>
      </div>

      <div className="rise relative mt-6 h-[56svh] max-h-[44rem] min-h-[24rem] sm:mt-8 sm:h-[calc(100svh-23rem)]" style={{ animationDelay: ".12s" }}>
        <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-(--charcoal)">
          <HeroVideo />
        </div>

        <div className="absolute bottom-4 left-4 flex items-center gap-3 sm:bottom-6 sm:left-6">
          <p className="grid size-24 place-content-center rounded-full bg-white/95 text-center sm:size-28">
            <strong className="text-3xl leading-none font-semibold tracking-tight">04</strong>
            <span className="mt-1 text-[0.6875rem] leading-tight font-medium text-(--grey)">
              Fitness
              <br />
              Locations
            </span>
          </p>
          <a
            href="#branches"
            aria-label="See our four locations"
            className="grid size-16 place-content-center rounded-full bg-white/95 transition-colors hover:bg-(--ink) hover:text-white max-sm:hidden"
          >
            <ArrowDown aria-hidden className="size-6" />
          </a>
        </div>

        <div className="notch">
          <a href="#facilities" className="flex items-center gap-3 rounded-2xl bg-white py-3 pr-3 pl-4">
            <span className="text-sm leading-tight font-semibold max-sm:max-w-24">Modern Training Facilities</span>
            <span className="grid size-9 place-content-center rounded-full bg-(--ink) text-white">
              <ArrowUpRight aria-hidden className="size-4" />
            </span>
          </a>
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr_auto] lg:items-center lg:gap-8">
        <p className="text-2xl leading-tight font-semibold tracking-tight">
          Build strength. Improve performance. Transform your lifestyle.
        </p>
        <p className="max-w-md text-sm leading-relaxed text-(--grey)">
          A premium fitness experience across four locations in Coimbatore, designed to help you move better, train harder and
          become stronger every day.
        </p>
        <div className="flex flex-wrap gap-2">
          <a href="#branches" className="pill pill-dark">
            Explore Our Gyms <ArrowUpRight aria-hidden />
          </a>
          <a href="#contact" className="pill pill-light">
            Join SCAJE FIT
          </a>
        </div>
      </div>
    </section>
  );
}
