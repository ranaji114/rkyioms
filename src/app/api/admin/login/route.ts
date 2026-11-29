import { NextResponse } from "next/server";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions, verifyAdminCredentials } from "@/lib/auth";
import { loginSchema } from "@/lib/validation";
import { clientKey, rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limit = rateLimit(clientKey(request, "admin-login"), 6, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, message: "Too many sign-in attempts. Please wait a few minutes." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(payload);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Enter a valid email address and password." },
      { status: 400 },
    );
  }

  const session = await verifyAdminCredentials(parsed.data.email, parsed.data.password);
  if (!session) {
    return NextResponse.json(
      { ok: false, message: "Incorrect email or password." },
      { status: 401 },
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, createSessionToken(session.sub), sessionCookieOptions());
  return response;
}
