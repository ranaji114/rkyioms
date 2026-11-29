import Link from "next/link";
import { ArrowUpRight, Pin } from "lucide-react";
import type { Notice } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

export function NoticeList({
  notices,
  emptyMessage = "No notices have been published yet.",
  tone = "dark",
}: {
  notices: Notice[];
  emptyMessage?: string;
  tone?: "dark" | "light";
}) {
  if (notices.length === 0) {
    return (
      <div
        className={cn(
          "border border-dashed px-6 py-10 text-sm",
          tone === "light" ? "border-paper/25 text-paper/70" : "border-line-dark text-moss",
        )}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <ul
      className={cn(
        "divide-y",
        tone === "light" ? "divide-paper/15 border-y border-paper/15" : "divide-line border-y border-line",
      )}
    >
      {notices.map((notice) => (
        <li key={notice.id}>
          <Link href={`/notices/${notice.id}`} className="group flex gap-5 py-4 sm:gap-8 sm:py-5">
            <div className="w-20 shrink-0 sm:w-24">
              <p
                className={cn(
                  "font-serif text-[0.95rem] leading-tight",
                  tone === "light" ? "text-paper" : "text-ink",
                )}
              >
                {formatDate(notice.date, "short")}
              </p>
              <p
                className={cn(
                  "mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em]",
                  tone === "light" ? "text-gold-soft" : "text-gold",
                )}
              >
                {notice.category}
              </p>
            </div>
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "text-[0.925rem] font-medium leading-snug transition-colors",
                  tone === "light"
                    ? "text-paper group-hover:text-gold-soft"
                    : "text-ink group-hover:text-forest",
                )}
              >
                {notice.pinned ? (
                  <Pin
                    className={cn("mr-1.5 inline h-3.5 w-3.5 align-[-2px]", tone === "light" ? "text-gold-soft" : "text-gold")}
                    aria-label="Pinned notice"
                  />
                ) : null}
                {notice.title}
              </p>
              <p
                className={cn(
                  "mt-1 line-clamp-2 text-[0.8rem] leading-relaxed",
                  tone === "light" ? "text-paper/65" : "text-moss",
                )}
              >
                {notice.body}
              </p>
            </div>
            <ArrowUpRight
              className={cn(
                "mt-1 h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                tone === "light" ? "text-paper/40 group-hover:text-gold-soft" : "text-line-dark group-hover:text-gold",
              )}
              aria-hidden
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
