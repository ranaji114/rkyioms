import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/content-store";
import { enquirySchema } from "@/lib/validation";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "enquiry"), 5, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many enquiries from this connection. Please try again shortly or call the office." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled: silently accept so bots do not retry.
  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return NextResponse.json({ ok: true, id: "received" });
  }

  const startedAt = Number(payload.startedAt ?? 0);
  if (startedAt && Date.now() - startedAt < 2500) {
    return NextResponse.json(
      { ok: false, message: "Please take a moment to review the form before submitting." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  }

  try {
    const enquiry = await createEnquiry(parsed.data);
    return NextResponse.json({ ok: true, id: enquiry.id }, { status: 201 });
  } catch (error) {
    console.error("[enquiries] failed to save", error);
    return NextResponse.json(
      { ok: false, message: "We could not save your enquiry right now. Please call the institute office." },
      { status: 500 },
    );
  }
}
