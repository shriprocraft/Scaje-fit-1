"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const today = () => new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "Asia/Kolkata" }).format(new Date());

/** Timetable row that highlights itself when it is today in Coimbatore. */
export function TodayRow({ day, children }: { day: string; children: React.ReactNode }) {
  const current = useSyncExternalStore(subscribe, today, () => "") === day;
  return (
    <tr aria-current={current ? "date" : undefined} className={`border-t border-(--line) ${current ? "bg-(--line)" : ""}`}>
      <th scope="row" className="px-3 py-4 text-left font-semibold sm:px-6">
        {day}
        {current && <span className="ml-2 rounded-full bg-(--ink) px-2 py-0.5 text-[0.625rem] text-white max-sm:sr-only">Today</span>}
      </th>
      {children}
    </tr>
  );
}
