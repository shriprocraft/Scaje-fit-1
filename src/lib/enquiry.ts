import { z } from "zod";
import { branches, branchOption } from "@/data/branches";
import { GOALS } from "@/data/site";

/** Returns the 10-digit number, or null if it is not a valid Indian mobile. */
export function normaliseMobile(value: string) {
  const digits = value.replace(/[\s()-]/g, "").replace(/^(\+91|91(?=\d{10}$)|0(?=\d{10}$))/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : null;
}

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(80, "Keep your name under 80 characters")
    .regex(/^[\p{L}\p{M} .'-]+$/u, "Use letters only in your name"),
  mobile: z.string().transform((v, ctx) => {
    const n = normaliseMobile(v);
    if (!n) {
      ctx.addIssue({ code: "custom", message: "Enter a 10-digit Indian mobile number starting 6–9" });
      return z.NEVER;
    }
    return n;
  }),
  branch: z.enum(branches.map(branchOption) as [string, ...string[]], { message: "Choose your preferred branch" }),
  goal: z.enum(GOALS, { message: "Choose your fitness goal" }),
});
