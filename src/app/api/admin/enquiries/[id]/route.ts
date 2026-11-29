import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteEnquiry, updateEnquiry } from "@/lib/content-store";

const STATUSES = new Set(["new", "contacted", "closed"]);

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 });

  const { id } = await context.params;
  let body: { status?: string; adminNote?: string };
  try {
    body = (await request.json()) as { status?: string; adminNote?: string };
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  if (body.status && !STATUSES.has(body.status)) {
    return NextResponse.json({ ok: false, message: "Unknown enquiry status." }, { status: 400 });
  }

  try {
    await updateEnquiry(id, {
      ...(body.status ? { status: body.status as "new" | "contacted" | "closed" } : {}),
      ...(body.adminNote !== undefined ? { adminNote: String(body.adminNote).slice(0, 2000) } : {}),
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin/enquiries] update failed", error);
    return NextResponse.json({ ok: false, message: "Could not update the enquiry." }, { status: 500 });
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 });

  const { id } = await context.params;
  try {
    await deleteEnquiry(id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[admin/enquiries] delete failed", error);
    return NextResponse.json({ ok: false, message: "Could not delete the enquiry." }, { status: 500 });
  }
}
