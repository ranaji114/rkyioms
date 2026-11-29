"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import type { Enquiry, EnquiryStatus } from "@/lib/types";
import { cn, formatDate, telHref, whatsappHref } from "@/lib/utils";

const filters: { value: "all" | EnquiryStatus; label: string }[] = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "closed", label: "Closed" },
];

const statusStyles: Record<EnquiryStatus, string> = {
  new: "bg-gold-pale text-[#7a5c1d] border-gold/30",
  contacted: "bg-cream text-forest border-forest/20",
  closed: "bg-line/50 text-moss border-line-dark",
};

export function EnquiryManager({ initial }: { initial: Enquiry[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState<"all" | EnquiryStatus>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [error, setError] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter !== "all" && item.status !== filter) return false;
      if (!needle) return true;
      return [item.name, item.mobile, item.email, item.course, item.address, item.message]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [items, filter, query]);

  async function patch(id: string, patchBody: { status?: EnquiryStatus; adminNote?: string }) {
    setBusyId(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patchBody),
      });
      const payload = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !payload.ok) {
        setError(payload.message ?? "Could not update the enquiry.");
        return;
      }
      setItems((current) =>
        current.map((item) => (item.id === id ? { ...item, ...patchBody } : item)),
      );
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  async function remove(id: string) {
    if (!window.confirm("Delete this enquiry permanently? This cannot be undone.")) return;
    setBusyId(id);
    setError("");
    try {
      const response = await fetch(`/api/admin/enquiries/${id}`, { method: "DELETE" });
      const payload = (await response.json()) as { ok?: boolean; message?: string };
      if (!response.ok || !payload.ok) {
        setError(payload.message ?? "Could not delete the enquiry.");
        return;
      }
      setItems((current) => current.filter((item) => item.id !== id));
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <div className="flex flex-col gap-3 border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {filters.map((option) => {
            const count =
              option.value === "all"
                ? items.length
                : items.filter((item) => item.status === option.value).length;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                aria-pressed={filter === option.value}
                className={cn(
                  "border px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] transition",
                  filter === option.value
                    ? "border-forest bg-forest text-paper"
                    : "border-line text-moss hover:border-forest/30 hover:text-forest",
                )}
              >
                {option.label} ({count})
              </button>
            );
          })}
        </div>
        <label className="flex items-center gap-2 border border-line px-3 py-1.5">
          <Search className="h-3.5 w-3.5 text-moss" aria-hidden />
          <span className="sr-only">Search enquiries</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search name, mobile, course…"
            className="w-full bg-transparent text-[0.8rem] text-ink outline-none sm:w-56"
          />
        </label>
      </div>

      {error ? (
        <p className="mt-3 border border-danger/25 bg-danger/5 px-3.5 py-2.5 text-[0.8rem] text-danger">
          {error}
        </p>
      ) : null}

      <div className="mt-4 space-y-3">
        {visible.length === 0 ? (
          <div className="border border-dashed border-line-dark bg-white px-6 py-14 text-center">
            <p className="text-[0.9rem] text-ink">No enquiries to show.</p>
            <p className="mt-1 text-[0.8rem] text-moss">
              {items.length === 0
                ? "Submissions from the public admission and contact forms will appear here."
                : "Try a different filter or search term."}
            </p>
          </div>
        ) : (
          visible.map((enquiry) => {
            const isOpen = openId === enquiry.id;
            const busy = busyId === enquiry.id;
            return (
              <article key={enquiry.id} className="border border-line bg-white">
                <div className="flex flex-wrap items-start justify-between gap-3 px-4 py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : enquiry.id)}
                    aria-expanded={isOpen}
                    className="flex min-w-0 flex-1 items-start gap-2.5 text-left"
                  >
                    <ChevronDown
                      className={cn("mt-1 h-4 w-4 shrink-0 text-moss transition", isOpen ? "rotate-180" : "")}
                      aria-hidden
                    />
                    <span className="min-w-0">
                      <span className="block text-[0.9rem] font-medium text-ink">
                        {enquiry.name}
                        <span className="ml-2 text-[0.7rem] font-normal text-moss">{enquiry.mobile}</span>
                      </span>
                      <span className="mt-0.5 block truncate text-[0.75rem] text-moss">
                        {enquiry.course} · {formatDate(enquiry.createdAt, "short")}
                      </span>
                    </span>
                  </button>

                  <div className="flex shrink-0 items-center gap-2">
                    <select
                      value={enquiry.status}
                      disabled={busy}
                      onChange={(event) => void patch(enquiry.id, { status: event.target.value as EnquiryStatus })}
                      aria-label={`Status for ${enquiry.name}`}
                      className={cn(
                        "border px-2 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.08em]",
                        statusStyles[enquiry.status],
                      )}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => void remove(enquiry.id)}
                      disabled={busy}
                      className="p-1.5 text-moss transition hover:text-danger disabled:opacity-50"
                      aria-label={`Delete enquiry from ${enquiry.name}`}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden />
                    </button>
                  </div>
                </div>

                {isOpen ? (
                  <div className="border-t border-line bg-paper p-4">
                    <dl className="grid gap-3 text-[0.82rem] sm:grid-cols-2">
                      <div>
                        <dt className="text-[0.62rem] uppercase tracking-[0.1em] text-moss">Father&apos;s name</dt>
                        <dd className="mt-0.5 text-ink">{enquiry.fatherName}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.62rem] uppercase tracking-[0.1em] text-moss">Qualification</dt>
                        <dd className="mt-0.5 text-ink">{enquiry.qualification}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.62rem] uppercase tracking-[0.1em] text-moss">Email</dt>
                        <dd className="mt-0.5 break-all text-ink">{enquiry.email || "—"}</dd>
                      </div>
                      <div>
                        <dt className="text-[0.62rem] uppercase tracking-[0.1em] text-moss">Received</dt>
                        <dd className="mt-0.5 text-ink">{formatDate(enquiry.createdAt)}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[0.62rem] uppercase tracking-[0.1em] text-moss">Address</dt>
                        <dd className="mt-0.5 text-ink">{enquiry.address}</dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-[0.62rem] uppercase tracking-[0.1em] text-moss">Message</dt>
                        <dd className="mt-0.5 whitespace-pre-line leading-relaxed text-ink">
                          {enquiry.message || "—"}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-3">
                      <a
                        href={telHref(enquiry.mobile)}
                        className="inline-flex items-center gap-1.5 border border-forest/20 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-forest transition hover:bg-cream"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden /> Call
                      </a>
                      <a
                        href={whatsappHref(
                          enquiry.mobile,
                          `Hello ${enquiry.name}, this is RKYIOMS regarding your D.Pharm admission enquiry.`,
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-forest/20 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-forest transition hover:bg-cream"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden /> WhatsApp
                      </a>
                      {enquiry.email ? (
                        <a
                          href={`mailto:${enquiry.email}?subject=${encodeURIComponent("Your D.Pharm enquiry at RKYIOMS")}`}
                          className="inline-flex items-center gap-1.5 border border-forest/20 px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-forest transition hover:bg-cream"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden /> Email
                        </a>
                      ) : null}
                    </div>

                    <div className="mt-4">
                      <label
                        htmlFor={`note-${enquiry.id}`}
                        className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-moss"
                      >
                        Internal note
                      </label>
                      <textarea
                        id={`note-${enquiry.id}`}
                        rows={2}
                        className="field-input mt-1 resize-y"
                        value={noteDrafts[enquiry.id] ?? enquiry.adminNote}
                        onChange={(event) =>
                          setNoteDrafts((current) => ({ ...current, [enquiry.id]: event.target.value }))
                        }
                        placeholder="Called on 12 Nov — documents pending"
                      />
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() =>
                          void patch(enquiry.id, {
                            adminNote: noteDrafts[enquiry.id] ?? enquiry.adminNote,
                          })
                        }
                        className="mt-2 inline-flex items-center gap-1.5 border border-forest/20 bg-white px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-forest transition hover:bg-cream disabled:opacity-50"
                      >
                        <Save className="h-3.5 w-3.5" aria-hidden /> Save note
                      </button>
                    </div>
                  </div>
                ) : null}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
