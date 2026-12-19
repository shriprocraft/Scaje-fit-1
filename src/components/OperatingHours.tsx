import { Moon, Sun } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionHead } from "./SectionHead";
import { TodayRow } from "./TodayRow";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const time = "mt-8 text-[clamp(2.25rem,4.6vw,3.6rem)] leading-none font-semibold tracking-[-0.045em] whitespace-nowrap";

export function OperatingHours() {
  return (
    <section id="timings" className="wrap pb-24 sm:pb-32">
      <SectionHead label="Your time. Your training." title="Find your perfect workout time.">
        Consistency is the foundation of every transformation. Find a workout schedule that fits your daily routine.
      </SectionHead>

      <Reveal className="grid gap-4 lg:grid-cols-[2fr_3fr]">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
          <div className="rounded-[1.75rem] bg-white p-7 sm:p-9">
            <h3 className="flex items-center gap-2 text-sm font-bold"><Sun aria-hidden className="size-4" /> Morning session</h3>
            <p className={time}>6:00 AM –<br />1:00 PM</p>
          </div>
          <div className="rounded-[1.75rem] bg-(--ink) p-7 text-white sm:p-9">
            <h3 className="flex items-center gap-2 text-sm font-bold"><Moon aria-hidden className="size-4" /> Evening session</h3>
            <p className={time}>4:30 PM –<br />9:30 PM</p>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-[1.75rem] bg-white">
          <table className="w-full flex-1 text-sm">
            <caption className="px-3 py-4 text-left text-(--grey) sm:px-6">All four branches follow the same schedule.</caption>
            <thead>
              <tr className="border-t border-(--line) text-left">
                <th scope="col" className="px-3 py-3 font-medium text-(--grey) sm:px-6">Day</th>
                <th scope="col" className="px-2 py-3 font-medium text-(--grey)">Morning</th>
                <th scope="col" className="px-2 py-3 font-medium text-(--grey)">Evening</th>
              </tr>
            </thead>
            <tbody>
              {DAYS.map((day) => (
                <TodayRow key={day} day={day}>
                  <td className="px-2 py-4">6 AM – 1 PM</td>
                  <td className="px-2 py-4">4:30 PM – 9:30 PM</td>
                </TodayRow>
              ))}
              <TodayRow day="Sunday">
                <td colSpan={2} className="px-2 py-4">
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-(--grey) px-3 py-1 font-bold">
                    <span aria-hidden className="size-2 rounded-full bg-(--grey)" /> Closed
                  </span>
                </td>
              </TodayRow>
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
