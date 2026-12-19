import { ArrowUp } from "lucide-react";
import { branches, branchOption } from "@/data/branches";
import { NAV, PHONE_DISPLAY, PHONE_HREF } from "@/data/site";
import { Logo } from "./Logo";

const head = "mb-4 text-sm font-bold";
const link = "inline-block py-1.5 text-sm text-(--grey) transition-colors hover:text-(--ink)";

export function Footer() {
  return (
    <footer className="wrap pt-20 pb-24">
      <div className="text-center">
        <p className="text-[clamp(2.75rem,9vw,7rem)] leading-none font-semibold tracking-[-0.055em]">Stronger Every Day.</p>
        <p className="mx-auto mt-5 max-w-md text-(--grey)">Building stronger bodies and healthier lifestyles across Coimbatore.</p>
      </div>

      <div className="mt-16 grid gap-10 rounded-[1.75rem] bg-white p-7 sm:grid-cols-2 sm:p-10 lg:grid-cols-[1fr_1.6fr_1fr_1.2fr]">
        <nav aria-label="Footer">
          <h2 className={head}>Quick navigation</h2>
          <ul>
            {[...NAV, { href: "#contact", label: "Contact" }].map((n) => (
              <li key={n.href}><a href={n.href} className={link}>{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={head}>Our locations</h2>
          <ul>
            {branches.map((b) => (
              <li key={b.id}><a href="#branches" className={link}>{branchOption(b)}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={head}>Contact</h2>
          <a href={PHONE_HREF} className={link}>{PHONE_DISPLAY}</a>
        </div>
        <div>
          <h2 className={head}>Operating hours</h2>
          <p className="text-sm leading-7 text-(--grey)">
            Monday – Saturday
            <br />6:00 AM – 1:00 PM
            <br />4:30 PM – 9:30 PM
            <br />Sunday – Closed
          </p>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <Logo className="h-5" />
        <p className="text-xs text-(--grey)">© 2026 SCAJE FIT. All Rights Reserved.</p>
        <a href="#home" className="pill pill-light">Back to top <ArrowUp aria-hidden /></a>
      </div>
    </footer>
  );
}
