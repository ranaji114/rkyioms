import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { saveUpload } from "@/lib/content-store";
import { clientKey, rateLimit } from "@/lib/rate-limit";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/gif",
  "application/pdf",
]);

const MAX_BYTES = 8 * 1024 * 1024;

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 });
  }

  const limit = rateLimit(clientKey(request, "upload"), 40, 60_000);
  if (!limit.allowed) {
    return NextResponse.json({ ok: false, message: "Too many uploads. Please slow down." }, { status: 429 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid upload." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, message: "No file provided." }, { status: 400 });
  }
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { ok: false, message: "Upload a JPG, PNG, WebP, GIF or PDF file." },
      { status: 415 },
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ ok: false, message: "Files must be 8 MB or smaller." }, { status: 413 });
  }

  try {
    const url = await saveUpload(file);
    return NextResponse.json({ ok: true, url });
  } catch (error) {
    console.error("[admin/upload] failed", error);
    return NextResponse.json({ ok: false, message: "Upload failed. Please try again." }, { status: 500 });
  }
}
