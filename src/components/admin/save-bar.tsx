"use client";

import { AlertCircle, CheckCircle2, Loader2, Save } from "lucide-react";

export type SaveState = "idle" | "saving" | "saved" | "error";

export function SaveBar({
  state,
  message,
  dirty,
  onSave,
  label = "Save changes",
}: {
  state: SaveState;
  message?: string;
  dirty: boolean;
  onSave: () => void;
  label?: string;
}) {
  return (
    <div className="sticky bottom-0 z-20 -mx-5 mt-8 border-t border-line bg-paper/95 px-5 py-3 backdrop-blur-sm lg:-mx-8 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[0.78rem] text-moss">
          {state === "error" ? (
            <>
              <AlertCircle className="h-4 w-4 text-danger" aria-hidden />
              <span className="text-danger">{message ?? "Could not save changes."}</span>
            </>
          ) : state === "saved" ? (
            <>
              <CheckCircle2 className="h-4 w-4 text-forest-soft" aria-hidden />
              <span className="text-forest">Saved — the public website is updated.</span>
            </>
          ) : dirty ? (
            <>
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden />
              Unsaved changes
            </>
          ) : (
            "All changes saved"
          )}
        </p>
        <button
          type="button"
          onClick={onSave}
          disabled={state === "saving"}
          className="inline-flex items-center gap-2 bg-forest px-5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-paper transition hover:bg-forest-deep disabled:cursor-not-allowed disabled:opacity-60"
        >
          {state === "saving" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Save className="h-4 w-4" aria-hidden />
          )}
          {state === "saving" ? "Saving…" : label}
        </button>
      </div>
    </div>
  );
}
