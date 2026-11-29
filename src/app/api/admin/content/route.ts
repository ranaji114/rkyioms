import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getContent, saveContentSection } from "@/lib/content-store";
import { sanitizeSection, sectionFields } from "@/lib/admin-schema";
import type { ContentKey } from "@/lib/types";

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function deepMerge(base: unknown, patch: unknown): unknown {
  if (!isPlainObject(base) || !isPlainObject(patch)) return patch;
  const result: Record<string, unknown> = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    result[key] = isPlainObject(value) && isPlainObject(base[key]) ? deepMerge(base[key], value) : value;
  }
  return result;
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, message: "Not authorised." }, { status: 401 });
  }

  let body: { key?: string; value?: unknown };
  try {
    body = (await request.json()) as { key?: string; value?: unknown };
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const key = body.key as ContentKey | undefined;
  if (!key || !(key in sectionFields)) {
    return NextResponse.json({ ok: false, message: "Unknown content section." }, { status: 400 });
  }

  try {
    const config = sectionFields[key];
    let nextValue: unknown;

    if (config.kind === "object") {
      // Object sections (settings, homepage, admissions, management) are
      // edited from more than one screen, so only the keys actually submitted
      // are validated and merged over the stored value.
      const patch = sanitizeSection(key, body.value, true);
      const current = await getContent();
      nextValue = deepMerge(current[key], patch);
    } else {
      nextValue = sanitizeSection(key, body.value);
    }

    const updated = await saveContentSection(key, nextValue as never);
    return NextResponse.json({ ok: true, data: updated[key] });
  } catch (error) {
    console.error("[admin/content] save failed", error);
    return NextResponse.json(
      { ok: false, message: error instanceof Error ? error.message : "Could not save changes." },
      { status: 400 },
    );
  }
}
