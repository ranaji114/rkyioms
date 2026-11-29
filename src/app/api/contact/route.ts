import { NextResponse } from "next/server";
import { z } from "zod";
import { createEnquiry } from "@/lib/content-store";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  mobile: z.string().trim().regex(/^(\+91[\s-]?)?[6-9]\d{9}$/),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(1000),
});

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "contact"), 5, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many messages from this connection. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  if (typeof payload.website === "string" && payload.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const startedAt = Number(payload.startedAt ?? 0);
  if (startedAt && Date.now() - startedAt < 2500) {
    return NextResponse.json(
      { ok: false, message: "Please take a moment to review the form before submitting." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(payload);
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
    await createEnquiry({
      name: parsed.data.name,
      fatherName: "—",
      mobile: parsed.data.mobile,
      email: parsed.data.email,
      qualification: "Not applicable",
      course: `General enquiry — ${parsed.data.subject}`,
      address: "—",
      message: parsed.data.message,
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("[contact] failed to save", error);
    return NextResponse.json(
      { ok: false, message: "We could not send your message. Please call the institute office." },
      { status: 500 },
    );
  }
}
