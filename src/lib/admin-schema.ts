import type { ContentKey } from "@/lib/types";

function newId() {
  if (typeof globalThis.crypto !== "undefined" && "randomUUID" in globalThis.crypto) {
    return globalThis.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "date"
  | "select"
  | "checkbox"
  | "image"
  | "file"
  | "list"
  | "group"
  | "array";

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  help?: string;
  options?: string[];
  required?: boolean;
  rows?: number;
  full?: boolean;
  min?: number;
  max?: number;
  fields?: FieldDef[];
  itemFields?: FieldDef[];
  itemLabelKey?: string;
}

export const noticeCategories = ["Admission", "Examination", "Academic", "General"];
export const galleryCategories = ["Campus", "Laboratory", "Library", "Classroom", "Events"];

const generalFields: FieldDef[] = [
  { key: "name", label: "Institute name", type: "text", required: true },
  { key: "shortName", label: "Short name", type: "text", required: true },
  { key: "tagline", label: "Tagline", type: "text", full: true },
  { key: "established", label: "Year established", type: "text" },
  { key: "affiliation", label: "Affiliation", type: "text" },
  { key: "approval", label: "Approval", type: "text" },
  { key: "pciCode", label: "PCI institute code", type: "text" },
  { key: "bteCode", label: "BTE college code", type: "text" },
];

const admissionSettingsFields: FieldDef[] = [
  { key: "enabled", label: "Show admission banner", type: "checkbox", full: true },
  { key: "session", label: "Academic session", type: "text" },
  { key: "headline", label: "Banner headline", type: "text", full: true },
  { key: "note", label: "Banner note", type: "textarea", rows: 2, full: true },
  { key: "deadline", label: "Application deadline (optional)", type: "date" },
];

const socialFields: FieldDef[] = [
  { key: "facebook", label: "Facebook URL", type: "text" },
  { key: "instagram", label: "Instagram URL", type: "text" },
  { key: "youtube", label: "YouTube URL", type: "text" },
];

export const contactFields: FieldDef[] = [
  {
    key: "address",
    label: "Campus address",
    type: "group",
    full: true,
    fields: [
      { key: "line1", label: "Address line 1", type: "text", required: true },
      { key: "line2", label: "Address line 2", type: "text" },
      { key: "district", label: "District", type: "text", required: true },
      { key: "state", label: "State", type: "text", required: true },
      { key: "pincode", label: "PIN code", type: "text", required: true },
    ],
  },
  { key: "phones", label: "Phone numbers", type: "list", help: "One number per entry.", full: true },
  { key: "whatsapp", label: "WhatsApp number (with country code)", type: "text" },
  { key: "email", label: "Email address", type: "text", required: true },
  { key: "officeHours", label: "Office hours", type: "text", full: true },
  {
    key: "mapQuery",
    label: "Google Maps search text",
    type: "text",
    full: true,
    help: "Used for the embedded map and the directions link.",
  },
  { key: "social", label: "Social profiles", type: "group", full: true, fields: socialFields },
];

export const settingsFields: FieldDef[] = [...generalFields, ...contactFields, ...admissionSettingsFields];

export const instituteFields: FieldDef[] = generalFields;
export const announcementFields: FieldDef[] = admissionSettingsFields;

export const homeFields: FieldDef[] = [
  {
    key: "hero",
    label: "Hero section",
    type: "group",
    full: true,
    fields: [
      { key: "eyebrow", label: "Eyebrow label", type: "text", full: true },
      { key: "title", label: "Headline", type: "textarea", rows: 2, full: true, required: true },
      { key: "subtitle", label: "Supporting paragraph", type: "textarea", rows: 3, full: true },
      { key: "image", label: "Hero image", type: "image" },
      { key: "imageAlt", label: "Image alt text", type: "text" },
    ],
  },
  {
    key: "stats",
    label: "Key facts strip",
    type: "array",
    full: true,
    itemLabelKey: "label",
    itemFields: [
      { key: "label", label: "Label", type: "text", required: true },
      { key: "value", label: "Value", type: "text", required: true },
    ],
  },
  {
    key: "about",
    label: "About the institute",
    type: "group",
    full: true,
    fields: [
      { key: "eyebrow", label: "Eyebrow label", type: "text" },
      { key: "title", label: "Heading", type: "textarea", rows: 2, full: true },
      { key: "paragraphs", label: "Paragraphs", type: "list", full: true },
      { key: "image", label: "Section image", type: "image" },
      { key: "imageAlt", label: "Image alt text", type: "text" },
      { key: "points", label: "Key points", type: "list", full: true },
    ],
  },
  {
    key: "highlights",
    label: "Institute highlights",
    type: "array",
    full: true,
    itemLabelKey: "title",
    itemFields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "description", label: "Description", type: "textarea", rows: 3, full: true },
    ],
  },
  {
    key: "whyChoose",
    label: "Why choose us",
    type: "group",
    full: true,
    fields: [
      { key: "title", label: "Heading", type: "text", full: true },
      { key: "intro", label: "Intro paragraph", type: "textarea", rows: 3, full: true },
      {
        key: "items",
        label: "Reasons",
        type: "array",
        full: true,
        itemLabelKey: "title",
        itemFields: [
          { key: "title", label: "Title", type: "text", required: true },
          { key: "description", label: "Description", type: "textarea", rows: 3, full: true },
        ],
      },
    ],
  },
  {
    key: "facilities",
    label: "Facilities preview",
    type: "group",
    full: true,
    fields: [
      { key: "eyebrow", label: "Eyebrow label", type: "text" },
      { key: "title", label: "Heading", type: "text", full: true },
      { key: "intro", label: "Intro paragraph", type: "textarea", rows: 3, full: true },
      {
        key: "items",
        label: "Facilities",
        type: "array",
        full: true,
        itemLabelKey: "title",
        itemFields: [
          { key: "title", label: "Title", type: "text", required: true },
          { key: "description", label: "Description", type: "textarea", rows: 3, full: true },
        ],
      },
    ],
  },
  {
    key: "admissionSteps",
    label: "Admission process",
    type: "array",
    full: true,
    itemLabelKey: "title",
    itemFields: [
      { key: "title", label: "Step title", type: "text", required: true },
      { key: "description", label: "Step description", type: "textarea", rows: 3, full: true },
    ],
  },
  {
    key: "cta",
    label: "Closing call to action",
    type: "group",
    full: true,
    fields: [
      { key: "title", label: "Heading", type: "text", full: true },
      { key: "body", label: "Body", type: "textarea", rows: 3, full: true },
    ],
  },
];

export const admissionsFields: FieldDef[] = [
  { key: "eyebrow", label: "Eyebrow label", type: "text" },
  { key: "session", label: "Academic session", type: "text" },
  { key: "title", label: "Page heading", type: "text", full: true },
  { key: "intro", label: "Intro paragraph", type: "textarea", rows: 3, full: true },
  {
    key: "process",
    label: "Admission steps",
    type: "array",
    full: true,
    itemLabelKey: "title",
    itemFields: [
      { key: "title", label: "Step title", type: "text", required: true },
      { key: "description", label: "Step description", type: "textarea", rows: 3, full: true },
    ],
  },
  { key: "documents", label: "Documents required", type: "list", full: true },
  { key: "instructions", label: "Important instructions", type: "list", full: true },
];

export const courseFields: FieldDef[] = [
  { key: "name", label: "Course name", type: "text", required: true },
  { key: "shortName", label: "Short name", type: "text", required: true },
  { key: "slug", label: "URL slug", type: "text", required: true, help: "Used for the course detail page." },
  { key: "duration", label: "Duration", type: "text" },
  { key: "seats", label: "Sanctioned seats", type: "number", min: 0, max: 1000 },
  { key: "feePerYear", label: "Fee per year (₹)", type: "number", min: 0 },
  { key: "affiliation", label: "Affiliation", type: "text", full: true },
  { key: "approval", label: "Approval", type: "text" },
  { key: "published", label: "Published on website", type: "checkbox" },
  { key: "eligibility", label: "Eligibility", type: "textarea", rows: 3, full: true },
  { key: "overview", label: "Overview paragraphs", type: "list", full: true },
  {
    key: "curriculum",
    label: "Curriculum",
    type: "array",
    full: true,
    itemLabelKey: "year",
    itemFields: [
      { key: "year", label: "Year / semester", type: "text", required: true },
      { key: "subjects", label: "Subjects", type: "list", full: true },
    ],
  },
  { key: "admissionProcess", label: "Admission process", type: "list", full: true },
  { key: "careers", label: "Career opportunities", type: "list", full: true },
];

export const facultyFields: FieldDef[] = [
  { key: "name", label: "Full name", type: "text", required: true },
  { key: "designation", label: "Designation", type: "text", required: true },
  { key: "qualification", label: "Qualification", type: "text" },
  { key: "department", label: "Department", type: "text" },
  { key: "experience", label: "Experience", type: "text" },
  { key: "email", label: "Email (optional)", type: "text" },
];

export const noticeFields: FieldDef[] = [
  { key: "title", label: "Notice title", type: "text", required: true, full: true },
  { key: "date", label: "Date", type: "date", required: true },
  { key: "category", label: "Category", type: "select", options: noticeCategories },
  { key: "pinned", label: "Pin to top", type: "checkbox" },
  { key: "body", label: "Notice text", type: "textarea", rows: 5, full: true, required: true },
  { key: "fileUrl", label: "Attachment (PDF)", type: "file", full: true },
];

export const galleryFields: FieldDef[] = [
  { key: "src", label: "Image", type: "image", full: true, required: true },
  { key: "alt", label: "Alt text", type: "text", full: true, required: true },
  { key: "caption", label: "Caption", type: "text", full: true },
  { key: "category", label: "Category", type: "select", options: galleryCategories },
];

export const testimonialFields: FieldDef[] = [
  { key: "name", label: "Student name", type: "text", required: true },
  { key: "program", label: "Programme", type: "text" },
  { key: "year", label: "Year / batch", type: "text" },
  { key: "quote", label: "Testimonial", type: "textarea", rows: 4, full: true, required: true },
];

export const feeFields: FieldDef[] = [
  { key: "particular", label: "Particular", type: "text", required: true, full: true },
  { key: "amount", label: "Amount (₹)", type: "number", required: true, min: 0 },
  { key: "note", label: "Note", type: "text", full: true },
];

export const documentFields: FieldDef[] = [
  { key: "title", label: "Document title", type: "text", required: true, full: true },
  { key: "description", label: "Description", type: "textarea", rows: 2, full: true },
  { key: "fileUrl", label: "PDF file", type: "file", required: true, full: true },
  { key: "uploadedAt", label: "Uploaded on", type: "date" },
];

export const managementFields: FieldDef[] = [
  { key: "intro", label: "Intro paragraph", type: "textarea", rows: 3, full: true },
  { key: "messageQuote", label: "Manager's message quote", type: "textarea", rows: 2, full: true },
  { key: "messageBody", label: "Manager's message paragraphs", type: "list", full: true },
  { key: "messageName", label: "Name", type: "text" },
  { key: "messageRole", label: "Role", type: "text" },
  {
    key: "members",
    label: "Governing body members",
    type: "array",
    full: true,
    itemLabelKey: "name",
    itemFields: [
      { key: "name", label: "Name", type: "text", required: true },
      { key: "designation", label: "Designation", type: "text", required: true },
      { key: "address", label: "Address", type: "text", full: true },
    ],
  },
];

export const sectionFields: Record<ContentKey, { kind: "object" | "array"; fields: FieldDef[] }> = {
  settings: { kind: "object", fields: settingsFields },
  home: { kind: "object", fields: homeFields },
  admissions: { kind: "object", fields: admissionsFields },
  courses: { kind: "array", fields: courseFields },
  faculty: { kind: "array", fields: facultyFields },
  notices: { kind: "array", fields: noticeFields },
  gallery: { kind: "array", fields: galleryFields },
  testimonials: { kind: "array", fields: testimonialFields },
  fees: { kind: "array", fields: feeFields },
  documents: { kind: "array", fields: documentFields },
  management: { kind: "object", fields: managementFields },
};

/* -------------------------------------------------------------------------- */
/*                          Server-side sanitisation                          */
/* -------------------------------------------------------------------------- */

function text(value: unknown, max = 4000) {
  return typeof value === "string" ? value.slice(0, max).trim() : "";
}

function numberValue(value: unknown, min = 0, max = 10_000_000) {
  const parsed = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(parsed)) return 0;
  return Math.min(Math.max(Math.round(parsed), min), max);
}

export function sanitizeFields(
  fields: FieldDef[],
  input: unknown,
  partial = false,
): Record<string, unknown> {
  const source = (input ?? {}) as Record<string, unknown>;
  const output: Record<string, unknown> = {};

  for (const field of fields) {
    // In partial mode (used for object sections that are merged into stored
    // content) fields the editor did not send are left untouched.
    if (partial && !(field.key in source)) continue;
    const raw = source[field.key];
    switch (field.type) {
      case "text":
      case "date":
      case "image":
      case "file":
        output[field.key] = text(raw, field.type === "text" ? 2000 : 1000);
        break;
      case "textarea":
        output[field.key] = text(raw, 8000);
        break;
      case "number":
        output[field.key] = numberValue(raw, field.min ?? 0, field.max ?? 10_000_000);
        break;
      case "checkbox":
        output[field.key] = Boolean(raw);
        break;
      case "select":
        output[field.key] = field.options?.includes(String(raw)) ? String(raw) : field.options?.[0] ?? "";
        break;
      case "list":
        output[field.key] = Array.isArray(raw)
          ? raw.map((entry) => text(entry, 1200)).filter(Boolean).slice(0, 60)
          : [];
        break;
      case "group":
        output[field.key] = sanitizeFields(field.fields ?? [], raw, partial);
        break;
      case "array":
        output[field.key] = Array.isArray(raw)
          ? raw.slice(0, 80).map((entry) => {
              const item = sanitizeFields(field.itemFields ?? [], entry);
              const id = text((entry as Record<string, unknown>)?.id, 80);
              return { id: id || newId(), ...item };
            })
          : [];
        break;
    }
  }
  return output;
}

export function sanitizeSection(key: ContentKey, value: unknown, partial = false) {
  const config = sectionFields[key];
  if (!config) throw new Error("Unknown content section");
  if (config.kind === "array") {
    if (!Array.isArray(value)) throw new Error("Expected a list for this section");
    return sanitizeFields([{ key: "items", label: "Items", type: "array", itemFields: config.fields }], {
      items: value,
    }).items;
  }
  return sanitizeFields(config.fields, value, partial);
}

export function emptyDraft(fields: FieldDef[]): Record<string, unknown> {
  const draft: Record<string, unknown> = {};
  for (const field of fields) {
    switch (field.type) {
      case "number":
        draft[field.key] = 0;
        break;
      case "checkbox":
        draft[field.key] = false;
        break;
      case "select":
        draft[field.key] = field.options?.[0] ?? "";
        break;
      case "list":
        draft[field.key] = [];
        break;
      case "array":
        draft[field.key] = [];
        break;
      case "group":
        draft[field.key] = emptyDraft(field.fields ?? []);
        break;
      default:
        draft[field.key] = "";
    }
  }
  return draft;
}
