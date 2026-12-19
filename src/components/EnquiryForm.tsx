"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { branches, branchOption } from "@/data/branches";
import { GOALS, PHONE_DISPLAY, whatsappUrl } from "@/data/site";
import { enquirySchema } from "@/lib/enquiry";
import { BRANCH_EVENT } from "./BranchActions";
import { WhatsAppIcon } from "./WhatsAppIcon";

const EMPTY = { name: "", mobile: "", branch: "", goal: "" };
type Field = keyof typeof EMPTY;
const field = "h-12! w-full rounded-xl! border border-[#d6d6d6] bg-white px-4 text-base! aria-invalid:border-2 aria-invalid:border-(--ink)! aria-invalid:ring-0!";

export function EnquiryForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const busy = useRef(false);
  const delivered = useRef(new Set<string>());

  useEffect(() => {
    const onBranch = (e: Event) => {
      setValues((v) => ({ ...v, branch: (e as CustomEvent<string>).detail }));
      setErrors((er) => ({ ...er, branch: undefined }));
      setStatus("idle");
    };
    window.addEventListener(BRANCH_EVENT, onBranch);
    return () => window.removeEventListener(BRANCH_EVENT, onBranch);
  }, []);

  function set(name: Field, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
    setStatus("idle");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message;
      setErrors(next);
      const messages = Object.values(next);
      toast.error(messages.length > 1 ? `Fix ${messages.length} fields to continue` : messages[0], {
        description: messages.length > 1 ? messages.join(". ") : undefined,
      });
      form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    const key = JSON.stringify(parsed.data);
    if (delivered.current.has(key)) {
      toast.info("You already sent this enquiry");
      return;
    }

    busy.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: new FormData(form).get("company") }),
        signal: AbortSignal.timeout(15_000),
      });
      if (res.ok) {
        delivered.current.add(key);
        setStatus("sent");
        toast.success("Enquiry sent");
      } else if (res.status === 503) {
        setStatus("fallback");
        toast.info("One more step: send your enquiry on WhatsApp");
      } else {
        setStatus("fallback");
        toast.error("Your enquiry was not sent", { description: "Try again, or send it on WhatsApp." });
      }
    } catch {
      setStatus("fallback");
      toast.error("Your enquiry was not sent", { description: "Check your connection, or send it on WhatsApp." });
    } finally {
      busy.current = false;
    }
  }

  const prefilled = whatsappUrl(
    `Hello SCAJE FIT, I would like to know more about gym membership.\nName: ${values.name.trim()}\nMobile: ${values.mobile.trim()}\nBranch: ${values.branch}\nGoal: ${values.goal}`,
  );

  const a11y = (name: Field) => ({
    id: name,
    name,
    value: values[name],
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    "aria-required": true,
  });

  const row = (name: Field, label: string, control: React.ReactNode, wide = false) => (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-semibold">{label}</label>
      {control}
      {errors[name] && <p id={`${name}-error`} className="mt-1.5 text-xs font-semibold">⚠ {errors[name]}</p>}
    </div>
  );

  const select = (name: Field, placeholder: string, options: readonly string[]) => (
    <div className="relative">
      <select {...a11y(name)} onChange={(e) => set(name, e.target.value)} className={`${field} appearance-none pr-10 ${values[name] ? "" : "text-(--grey)"}`}>
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute top-4 right-3 size-4" />
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[1.75rem] bg-white p-5 text-(--ink) sm:p-8">
      <h3 className="text-2xl font-semibold tracking-tight">Membership enquiry</h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {row("name", "Full name", <Input {...a11y("name")} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="e.g. Priya Kumar" className={field} />)}
        {row("mobile", "Mobile number", <Input {...a11y("mobile")} onChange={(e) => set("mobile", e.target.value)} type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="e.g. 98765 43210" className={field} />)}
        {row("branch", "Preferred branch", select("branch", "Choose a branch", branches.map(branchOption)), true)}
        {row("goal", "Fitness goal", select("goal", "Choose your goal", GOALS), true)}
      </div>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px]" />

      <button type="submit" disabled={status === "sending"} className="pill pill-dark mt-6 h-13 w-full disabled:cursor-wait disabled:opacity-70">
        {status === "sending" ? (<><Loader2 aria-hidden className="animate-spin" /> Sending…</>) : (<>ENQUIRE NOW <ArrowUpRight aria-hidden /></>)}
      </button>

      <div role="status">
        {status === "sent" && (
          <p className="mt-4 flex items-start gap-2 rounded-xl bg-(--page) p-4 text-sm font-semibold">
            <CheckCircle2 aria-hidden className="size-5 shrink-0" /> Enquiry sent. SCAJE FIT now has your details for {values.branch}.
          </p>
        )}
        {status === "fallback" && (
          <div className="mt-4 rounded-xl border-2 border-(--ink) p-4 text-sm">
            <p className="font-semibold">Your enquiry has not been sent yet.</p>
            <p className="mt-1 text-(--grey)">Open WhatsApp with your details filled in, then press send.</p>
            <a href={prefilled} target="_blank" rel="noopener noreferrer" className="pill pill-dark mt-3">
              <WhatsAppIcon /> Send on WhatsApp
            </a>
          </div>
        )}
      </div>

      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="pill pill-light mt-3 w-full">
        <WhatsAppIcon /> WhatsApp {PHONE_DISPLAY}
      </a>
    </form>
  );
}
