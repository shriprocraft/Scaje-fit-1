"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV, PHONE_DISPLAY, PHONE_HREF } from "@/data/site";
import { Logo } from "./Logo";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? "border-(--line) bg-[#f7f7f7]/90 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <a href="#home" aria-label="SCAJE FIT, back to top" className="justify-self-start">
          <Logo />
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full px-3 py-2 text-sm font-medium transition-colors hover:bg-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <a href="#contact" className="pill pill-light max-md:hidden">
            Contact Us <ArrowUpRight aria-hidden />
          </a>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="pill pill-dark w-11 px-0! md:hidden" aria-label="Open menu">
              <Menu aria-hidden />
            </SheetTrigger>
            <SheetContent side="right" className="w-[85%]! bg-white p-6">
              <SheetTitle>
                <Logo />
              </SheetTitle>
              <nav aria-label="Mobile">
                <ul className="mt-4">
                  {[...NAV, { href: "#contact", label: "Contact Us" }].map((item) => (
                    <li key={item.href} className="border-b border-(--line)">
                      <a href={item.href} onClick={() => setOpen(false)} className="block py-4 text-2xl font-semibold tracking-tight">
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
              <a href={PHONE_HREF} className="pill pill-dark mt-auto">
                Call {PHONE_DISPLAY}
              </a>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
