import { whatsappUrl } from "@/data/site";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SCAJE FIT on WhatsApp"
      className="fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-30 grid size-13 place-content-center rounded-full bg-(--ink) text-white shadow-[0_8px_24px_rgb(0_0_0/0.25)] ring-1 ring-white/30 transition-transform hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-6" />
    </a>
  );
}
