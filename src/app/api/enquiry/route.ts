import { enquirySchema } from "@/lib/enquiry";

/**
 * Forwards a validated enquiry to ENQUIRY_WEBHOOK_URL (CRM, Google Apps Script, Zapier, etc).
 * Success is only reported when that endpoint accepts it.
 */
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object") return Response.json({ error: "invalid" }, { status: 400 });

  // honeypot: real visitors never see or fill this field
  if (body.company) return Response.json({ error: "invalid" }, { status: 400 });

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) return Response.json({ error: "invalid" }, { status: 422 });

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) return Response.json({ error: "not_configured" }, { status: 503 });

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...parsed.data, source: "website", submittedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error) {
    console.error("Enquiry delivery failed:", error);
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
