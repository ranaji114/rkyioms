"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { FieldDef } from "@/lib/admin-schema";
import type { ContentKey } from "@/lib/types";
import { FieldRenderer, asObject, type Values } from "./field-renderer";
import { SaveBar, type SaveState } from "./save-bar";

export function SectionForm({
  sectionKey,
  fields,
  initial,
  deleteLabel,
}: {
  sectionKey: ContentKey;
  fields: FieldDef[];
  initial: Record<string, unknown>;
  deleteLabel?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState<Values>(asObject(initial));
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

  async function save() {
    setState("saving");
    setMessage("");
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: sectionKey, value }),
      });
      const payload = (await response.json()) as { ok?: boolean; data?: Values; message?: string };
      if (!response.ok || !payload.ok) {
        setState("error");
        setMessage(payload.message ?? "Could not save changes.");
        return;
      }
      if (payload.data) setValue(asObject(payload.data));
      setDirty(false);
      setState("saved");
      router.refresh();
      window.setTimeout(() => setState("idle"), 4000);
    } catch {
      setState("error");
      setMessage("Network error. Please check your connection and try again.");
    }
  }

  return (
    <div>
      <div className="border border-line bg-white p-5 sm:p-6">
        <FieldRenderer
          fields={fields}
          value={value}
          onChange={(next) => {
            setValue(next);
            setDirty(true);
            setState("idle");
          }}
        />
      </div>
      <SaveBar
        state={state}
        message={message}
        dirty={dirty}
        onSave={save}
        label={deleteLabel ?? "Save changes"}
      />
    </div>
  );
}
