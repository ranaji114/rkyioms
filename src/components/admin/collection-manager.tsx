"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import type { FieldDef } from "@/lib/admin-schema";
import { emptyDraft } from "@/lib/admin-schema";
import type { ContentKey } from "@/lib/types";
import { FieldRenderer, asArray, asString, type Values } from "./field-renderer";
import { SaveBar, type SaveState } from "./save-bar";

function newId() {
  if (typeof globalThis.crypto !== "undefined" && "randomUUID" in globalThis.crypto) {
    return globalThis.crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export function CollectionManager({
  sectionKey,
  fields,
  initial,
  itemLabelKey,
  singular,
  helper,
}: {
  sectionKey: ContentKey;
  fields: FieldDef[];
  initial: Record<string, unknown>[];
  itemLabelKey: string;
  singular: string;
  helper?: string;
}) {
  const router = useRouter();
  const [items, setItems] = useState<Values[]>(asArray(initial));
  const [openIndex, setOpenIndex] = useState<number | null>(initial.length > 0 ? 0 : null);
  const [dirty, setDirty] = useState(false);
  const [state, setState] = useState<SaveState>("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  function updateItems(next: Values[]) {
    setItems(next);
    setDirty(true);
    setState("idle");
  }

  async function save() {
    setState("saving");
    setMessage("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: sectionKey, value: items }),
      });
      const payload = (await response.json()) as { ok?: boolean; data?: Values[]; message?: string };
      if (!response.ok || !payload.ok) {
        setState("error");
        setMessage(payload.message ?? "Could not save changes.");
        return;
      }
      if (payload.data) setItems(asArray(payload.data));
      setDirty(false);
      setState("saved");
      router.refresh();
      window.setTimeout(() => setState("idle"), 4000);
    } catch {
      setState("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <div>
      {helper ? (
        <p className="mb-4 border border-line bg-white px-4 py-3 text-[0.8rem] leading-relaxed text-moss">
          {helper}
        </p>
      ) : null}

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="border border-dashed border-line-dark bg-white px-6 py-12 text-center">
            <p className="text-[0.9rem] text-ink">No {singular}s yet.</p>
            <p className="mt-1 text-[0.8rem] text-moss">
              Add the first {singular} — it will appear on the public website after saving.
            </p>
            <button
              type="button"
              onClick={() => {
                updateItems([{ id: newId(), ...emptyDraft(fields) }]);
                setOpenIndex(0);
              }}
              className="mt-4 inline-flex items-center gap-1.5 bg-forest px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:bg-forest-deep"
            >
              <Plus className="h-4 w-4" aria-hidden /> Add {singular}
            </button>
          </div>
        ) : (
          items.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={asString(item.id) || index} className="border border-line bg-white">
                <div className="flex items-center justify-between gap-3 px-4 py-3">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 items-center gap-2 text-left"
                  >
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-moss transition ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="block truncate text-[0.9rem] font-medium text-ink">
                        {asString(item[itemLabelKey]) || `${singular} ${index + 1}`}
                      </span>
                      <span className="block text-[0.68rem] uppercase tracking-[0.12em] text-moss">
                        Entry {index + 1}
                      </span>
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!window.confirm(`Delete this ${singular}? It will be removed when you save.`)) return;
                      updateItems(items.filter((_, itemIndex) => itemIndex !== index));
                      setOpenIndex(null);
                    }}
                    className="shrink-0 p-2 text-moss transition hover:text-danger"
                    aria-label={`Delete ${singular}`}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                  </button>
                </div>

                {isOpen ? (
                  <div className="border-t border-line bg-paper p-4 sm:p-5">
                    <FieldRenderer
                      fields={fields}
                      value={item}
                      onChange={(next) => {
                        const copy = [...items];
                        copy[index] = { ...item, ...next };
                        updateItems(copy);
                      }}
                      idPrefix={`${sectionKey}-${index}`}
                    />
                  </div>
                ) : null}
              </div>
            );
          })
        )}
      </div>

      {items.length > 0 ? (
        <button
          type="button"
          onClick={() => {
            updateItems([{ id: newId(), ...emptyDraft(fields) }, ...items]);
            setOpenIndex(0);
          }}
          className="mt-3 inline-flex items-center gap-1.5 border border-forest/20 bg-white px-4 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-forest transition hover:bg-cream"
        >
          <Plus className="h-4 w-4" aria-hidden /> Add {singular}
        </button>
      ) : null}

      <SaveBar state={state} message={message} dirty={dirty} onSave={save} />
    </div>
  );
}
