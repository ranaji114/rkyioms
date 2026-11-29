import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { defaultContent } from "@/lib/default-content";
import type { ContentData, ContentKey, Enquiry, EnquiryStatus } from "@/lib/types";
import { isSupabaseConfigured, supabaseAdmin } from "@/lib/supabase";

const DATA_DIR = path.join(process.cwd(), "data");
const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const ENQUIRY_FILE = path.join(DATA_DIR, "enquiries.json");
export const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

function mergeContent(stored: unknown): ContentData {
  if (!stored || typeof stored !== "object") return defaultContent;
  const incoming = stored as Partial<ContentData>;
  return {
    ...defaultContent,
    ...incoming,
    settings: {
      ...defaultContent.settings,
      ...(incoming.settings ?? {}),
      address: { ...defaultContent.settings.address, ...(incoming.settings?.address ?? {}) },
      admission: { ...defaultContent.settings.admission, ...(incoming.settings?.admission ?? {}) },
      social: { ...defaultContent.settings.social, ...(incoming.settings?.social ?? {}) },
    },
    home: {
      ...defaultContent.home,
      ...(incoming.home ?? {}),
      hero: { ...defaultContent.home.hero, ...(incoming.home?.hero ?? {}) },
      about: { ...defaultContent.home.about, ...(incoming.home?.about ?? {}) },
      whyChoose: { ...defaultContent.home.whyChoose, ...(incoming.home?.whyChoose ?? {}) },
      facilities: { ...defaultContent.home.facilities, ...(incoming.home?.facilities ?? {}) },
      cta: { ...defaultContent.home.cta, ...(incoming.home?.cta ?? {}) },
    },
    admissions: { ...defaultContent.admissions, ...(incoming.admissions ?? {}) },
  };
}

async function readLocalJson<T>(file: string): Promise<T | null> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

async function writeLocalJson(file: string, value: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2), "utf8");
}

/* -------------------------------------------------------------------------- */
/*                                  Content                                   */
/* -------------------------------------------------------------------------- */

export async function getContent(): Promise<ContentData> {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabaseAdmin()
      .from("site_content")
      .select("data")
      .eq("id", "site")
      .maybeSingle();
    if (error) {
      console.error("[content] Supabase read failed, using seed content:", error.message);
      return defaultContent;
    }
    return mergeContent(data?.data);
  }
  const stored = await readLocalJson<Partial<ContentData>>(CONTENT_FILE);
  return mergeContent(stored);
}

export async function saveContentSection<K extends ContentKey>(
  key: K,
  value: ContentData[K],
): Promise<ContentData> {
  const current = await getContent();
  const next: ContentData = { ...current, [key]: value } as ContentData;

  if (isSupabaseConfigured()) {
    const { error } = await supabaseAdmin()
      .from("site_content")
      .upsert({ id: "site", data: next, updated_at: new Date().toISOString() });
    if (error) throw new Error(`Supabase save failed: ${error.message}`);
    return next;
  }

  await writeLocalJson(CONTENT_FILE, next);
  return next;
}

/* -------------------------------------------------------------------------- */
/*                                 Enquiries                                  */
/* -------------------------------------------------------------------------- */

type EnquiryInput = Omit<Enquiry, "id" | "status" | "createdAt" | "adminNote">;

export async function listEnquiries(): Promise<Enquiry[]> {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabaseAdmin()
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) {
      console.error("[enquiries] read failed:", error.message);
      return [];
    }
    return (data ?? []).map(mapEnquiryRow);
  }
  const rows = (await readLocalJson<Enquiry[]>(ENQUIRY_FILE)) ?? [];
  return rows.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

function mapEnquiryRow(row: Record<string, unknown>): Enquiry {
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    fatherName: String(row.father_name ?? ""),
    mobile: String(row.mobile ?? ""),
    email: String(row.email ?? ""),
    qualification: String(row.qualification ?? ""),
    course: String(row.course ?? ""),
    address: String(row.address ?? ""),
    message: String(row.message ?? ""),
    status: (row.status as EnquiryStatus) ?? "new",
    createdAt: String(row.created_at ?? new Date().toISOString()),
    adminNote: String(row.admin_note ?? ""),
  };
}

export async function createEnquiry(input: EnquiryInput): Promise<Enquiry> {
  const enquiry: Enquiry = {
    ...input,
    id: randomUUID(),
    status: "new",
    createdAt: new Date().toISOString(),
    adminNote: "",
  };

  if (isSupabaseConfigured()) {
    const { error } = await supabaseAdmin().from("enquiries").insert({
      id: enquiry.id,
      name: enquiry.name,
      father_name: enquiry.fatherName,
      mobile: enquiry.mobile,
      email: enquiry.email,
      qualification: enquiry.qualification,
      course: enquiry.course,
      address: enquiry.address,
      message: enquiry.message,
      status: enquiry.status,
      admin_note: enquiry.adminNote,
      created_at: enquiry.createdAt,
    });
    if (error) throw new Error(`Supabase insert failed: ${error.message}`);
    return enquiry;
  }

  const rows = (await readLocalJson<Enquiry[]>(ENQUIRY_FILE)) ?? [];
  rows.push(enquiry);
  await writeLocalJson(ENQUIRY_FILE, rows);
  return enquiry;
}

export async function updateEnquiry(
  id: string,
  patch: Partial<Pick<Enquiry, "status" | "adminNote">>,
): Promise<void> {
  if (isSupabaseConfigured()) {
    const { error } = await supabaseAdmin()
      .from("enquiries")
      .update({
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.adminNote !== undefined ? { admin_note: patch.adminNote } : {}),
      })
      .eq("id", id);
    if (error) throw new Error(`Supabase update failed: ${error.message}`);
    return;
  }
  const rows = (await readLocalJson<Enquiry[]>(ENQUIRY_FILE)) ?? [];
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) throw new Error("Enquiry not found");
  rows[index] = { ...rows[index], ...patch };
  await writeLocalJson(ENQUIRY_FILE, rows);
}

export async function deleteEnquiry(id: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const { error } = await supabaseAdmin().from("enquiries").delete().eq("id", id);
    if (error) throw new Error(`Supabase delete failed: ${error.message}`);
    return;
  }
  const rows = (await readLocalJson<Enquiry[]>(ENQUIRY_FILE)) ?? [];
  await writeLocalJson(
    ENQUIRY_FILE,
    rows.filter((row) => row.id !== id),
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Uploads                                   */
/* -------------------------------------------------------------------------- */

export async function saveUpload(file: File): Promise<string> {
  const extension = (file.name.split(".").pop() ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const safeExtension = extension || (file.type === "application/pdf" ? "pdf" : "jpg");
  const fileName = `${Date.now()}-${randomUUID().slice(0, 8)}.${safeExtension}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  if (isSupabaseConfigured()) {
    const bucket = process.env.SUPABASE_STORAGE_BUCKET || "media";
    const { error } = await supabaseAdmin()
      .storage.from(bucket)
      .upload(fileName, buffer, { contentType: file.type, upsert: false });
    if (error) throw new Error(`Supabase upload failed: ${error.message}`);
    const { data } = supabaseAdmin().storage.from(bucket).getPublicUrl(fileName);
    return data.publicUrl;
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, fileName), buffer);
  return `/uploads/${fileName}`;
}
