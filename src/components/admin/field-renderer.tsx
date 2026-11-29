"use client";

import { useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  ChevronDown,
  ImagePlus,
  Loader2,
  Plus,
  Trash2,
  Upload,
} from "lucide-react";
import type { FieldDef } from "@/lib/admin-schema";
import { emptyDraft } from "@/lib/admin-schema";
import { cn } from "@/lib/utils";

export type Values = Record<string, unknown>;

export const asString = (value: unknown) =>
  typeof value === "string" ? value : value == null ? "" : String(value);
export const asNumber = (value: unknown) => (typeof value === "number" ? value : Number(value) || 0);
export const asBool = (value: unknown) => Boolean(value);
export const asArray = (value: unknown): Values[] =>
  Array.isArray(value) ? (value as Values[]) : [];
export const asObject = (value: unknown): Values =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Values) : {};

function newId() {
  if (typeof globalThis.crypto !== "undefined" && "randomUUID" in globalThis.crypto) {
    return globalThis.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function UploadField({
  value,
  onChange,
  accept,
  label,
  help,
}: {
  value: string;
  onChange: (next: string) => void;
  accept: string;
  label: string;
  help?: string;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const isPdf = value.toLowerCase().endsWith(".pdf");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body: form });
      const payload = (await response.json()) as { ok?: boolean; url?: string; message?: string };
      if (!response.ok || !payload.ok || !payload.url) {
        setError(payload.message ?? "Upload failed.");
        return;
      }
      onChange(payload.url);
    } catch {
      setError("Upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex flex-wrap items-start gap-3">
        {value && accept.includes("image") && !isPdf ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt="Selected image preview"
            className="h-20 w-28 border border-line object-cover"
          />
        ) : null}
        <div className="min-w-0 flex-1">
          <input
            type="url"
            className="field-input"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="https://… or upload a file"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 border border-forest/20 bg-white px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-forest transition hover:bg-cream disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden />
              ) : accept.includes("image") ? (
                <ImagePlus className="h-3.5 w-3.5" aria-hidden />
              ) : (
                <Upload className="h-3.5 w-3.5" aria-hidden />
              )}
              {uploading ? "Uploading…" : "Upload file"}
            </button>
            {value ? (
              <button
                type="button"
                onClick={() => onChange("")}
                className="text-[0.7rem] text-moss underline underline-offset-2 hover:text-danger"
              >
                Clear
              </button>
            ) : null}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="hidden"
            onChange={(event) => void handleFile(event.target.files?.[0])}
          />
          {error ? <p className="field-error">{error}</p> : null}
          {help ? <p className="field-hint">{help}</p> : null}
        </div>
      </div>
    </div>
  );
}

export function FieldRenderer({
  fields,
  value,
  onChange,
  idPrefix = "field",
}: {
  fields: FieldDef[];
  value: Values;
  onChange: (next: Values) => void;
  idPrefix?: string;
}) {
  const setField = (key: string, next: unknown) => onChange({ ...value, [key]: next });

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => {
        const id = `${idPrefix}-${field.key}`;
        const span = field.full || field.type === "group" || field.type === "array" || field.type === "list"
          ? "sm:col-span-2"
          : "";

        if (field.type === "group") {
          return (
            <fieldset key={field.key} className={cn("min-w-0 border-t border-line pt-4", span)}>
              <legend className="pr-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest">
                {field.label}
              </legend>
              <div className="mt-3">
                <FieldRenderer
                  fields={field.fields ?? []}
                  value={asObject(value[field.key])}
                  onChange={(next) => setField(field.key, next)}
                  idPrefix={id}
                />
              </div>
            </fieldset>
          );
        }

        if (field.type === "array") {
          const items = asArray(value[field.key]);
          const itemFields = field.itemFields ?? [];
          const update = (index: number, next: Values) => {
            const copy = [...items];
            copy[index] = next;
            setField(field.key, copy);
          };
          const move = (index: number, direction: -1 | 1) => {
            const target = index + direction;
            if (target < 0 || target >= items.length) return;
            const copy = [...items];
            [copy[index], copy[target]] = [copy[target], copy[index]];
            setField(field.key, copy);
          };

          return (
            <div key={field.key} className={span}>
              <div className="flex items-center justify-between gap-3">
                <span className="field-label !mb-0">
                  {field.label} <span className="text-moss">({items.length})</span>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setField(field.key, [...items, { id: newId(), ...emptyDraft(itemFields) }])
                  }
                  className="inline-flex items-center gap-1.5 border border-forest/20 bg-white px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-forest transition hover:bg-cream"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden /> Add
                </button>
              </div>

              {items.length === 0 ? (
                <p className="mt-2 border border-dashed border-line-dark px-4 py-5 text-[0.8rem] text-moss">
                  Nothing added yet. Use “Add” to create the first entry.
                </p>
              ) : (
                <ul className="mt-3 space-y-3">
                  {items.map((item, index) => (
                    <li key={asString(item.id) || index} className="border border-line bg-paper">
                      <details open={index === 0} className="group">
                        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3">
                          <span className="flex min-w-0 items-center gap-2 text-[0.85rem] text-ink">
                            <ChevronDown className="h-4 w-4 shrink-0 text-moss transition group-open:rotate-180" aria-hidden />
                            <span className="truncate">
                              {asString(item[field.itemLabelKey ?? "title"]) || `Entry ${index + 1}`}
                            </span>
                          </span>
                          <span className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              onClick={(event) => {
                                event.preventDefault();
                                move(index, -1);
                              }}
                              className="p-1.5 text-moss transition hover:text-forest"
                              aria-label="Move entry up"
                            >
                              <ArrowUp className="h-3.5 w-3.5" aria-hidden />
                            </button>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.preventDefault();
                                move(index, 1);
                              }}
                              className="p-1.5 text-moss transition hover:text-forest"
                              aria-label="Move entry down"
                            >
                              <ArrowDown className="h-3.5 w-3.5" aria-hidden />
                            </button>
                            <button
                              type="button"
                              onClick={(event) => {
                                event.preventDefault();
                                if (window.confirm("Remove this entry? It will be deleted when you save.")) {
                                  setField(
                                    field.key,
                                    items.filter((_, itemIndex) => itemIndex !== index),
                                  );
                                }
                              }}
                              className="p-1.5 text-moss transition hover:text-danger"
                              aria-label="Remove entry"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden />
                            </button>
                          </span>
                        </summary>
                        <div className="border-t border-line p-4">
                          <FieldRenderer
                            fields={itemFields}
                            value={item}
                            onChange={(next) => update(index, next)}
                            idPrefix={`${id}-${index}`}
                          />
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        }

        if (field.type === "list") {
          const list = Array.isArray(value[field.key]) ? (value[field.key] as unknown[]).map(asString) : [];
          return (
            <div key={field.key} className={span}>
              <span className="field-label">{field.label}</span>
              <div className="space-y-2">
                {list.map((entry, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <textarea
                      className="field-input resize-y"
                      rows={2}
                      value={entry}
                      onChange={(event) => {
                        const copy = [...list];
                        copy[index] = event.target.value;
                        setField(field.key, copy);
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setField(field.key, list.filter((_, i) => i !== index))}
                      className="mt-1 p-2 text-moss transition hover:text-danger"
                      aria-label="Remove item"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setField(field.key, [...list, ""])}
                  className="inline-flex items-center gap-1.5 border border-forest/20 bg-white px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-forest transition hover:bg-cream"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden /> Add line
                </button>
              </div>
              {field.help ? <p className="field-hint">{field.help}</p> : null}
            </div>
          );
        }

        if (field.type === "checkbox") {
          return (
            <label
              key={field.key}
              htmlFor={id}
              className={cn("flex items-center gap-3 border-t border-line pt-4 text-[0.85rem] text-ink", span)}
            >
              <input
                id={id}
                type="checkbox"
                checked={asBool(value[field.key])}
                onChange={(event) => setField(field.key, event.target.checked)}
                className="h-4 w-4 accent-[#14453a]"
              />
              {field.label}
            </label>
          );
        }

        if (field.type === "image" || field.type === "file") {
          return (
            <div key={field.key} className={span}>
              <UploadField
                label={field.label}
                value={asString(value[field.key])}
                onChange={(next) => setField(field.key, next)}
                accept={field.type === "image" ? "image/*" : "application/pdf,image/*"}
                help={field.help}
              />
            </div>
          );
        }

        if (field.type === "textarea") {
          return (
            <div key={field.key} className={span}>
              <label htmlFor={id} className="field-label">
                {field.label}
                {field.required ? <span className="text-danger"> *</span> : null}
              </label>
              <textarea
                id={id}
                rows={field.rows ?? 3}
                className="field-input resize-y"
                value={asString(value[field.key])}
                onChange={(event) => setField(field.key, event.target.value)}
                placeholder={field.placeholder}
              />
              {field.help ? <p className="field-hint">{field.help}</p> : null}
            </div>
          );
        }

        if (field.type === "select") {
          return (
            <div key={field.key} className={span}>
              <label htmlFor={id} className="field-label">
                {field.label}
              </label>
              <select
                id={id}
                className="field-input"
                value={asString(value[field.key])}
                onChange={(event) => setField(field.key, event.target.value)}
              >
                {(field.options ?? []).map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          );
        }

        return (
          <div key={field.key} className={span}>
            <label htmlFor={id} className="field-label">
              {field.label}
              {field.required ? <span className="text-danger"> *</span> : null}
            </label>
            <input
              id={id}
              type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
              className="field-input"
              value={
                field.type === "number"
                  ? String(asNumber(value[field.key]))
                  : asString(value[field.key])
              }
              onChange={(event) =>
                setField(
                  field.key,
                  field.type === "number" ? Number(event.target.value) : event.target.value,
                )
              }
              min={field.min}
              max={field.max}
              placeholder={field.placeholder}
            />
            {field.help ? <p className="field-hint">{field.help}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
