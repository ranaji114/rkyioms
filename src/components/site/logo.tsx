import Link from "next/link";
import { cn } from "@/lib/utils";

export function Logo({
  shortName = "RKYIOMS",
  name = "Ram Kumar Yadav Institute of Medical Science",
  tone = "dark",
  withSubtitle = true,
}: {
  shortName?: string;
  name?: string;
  tone?: "dark" | "light";
  withSubtitle?: boolean;
}) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label={`${name} — home`}>
      <span
        className={cn(
          "relative flex h-11 w-11 shrink-0 items-center justify-center border font-serif text-lg leading-none transition-colors",
          tone === "light"
            ? "border-paper/30 bg-paper/10 text-paper group-hover:bg-paper/15"
            : "border-forest/15 bg-forest text-paper group-hover:bg-forest-deep",
        )}
        aria-hidden
      >
        R
        <span className="absolute right-1.5 top-1.5 h-1 w-1 rounded-full bg-gold" />
      </span>
      <span className="flex flex-col">
        <span
          className={cn(
            "text-[0.95rem] font-semibold uppercase tracking-[0.18em]",
            tone === "light" ? "text-paper" : "text-ink",
          )}
        >
          {shortName}
        </span>
        {withSubtitle ? (
          <span
            className={cn(
              "mt-1 max-w-[15rem] text-[0.6rem] uppercase leading-[1.4] tracking-[0.14em]",
              tone === "light" ? "text-paper/60" : "text-moss",
            )}
          >
            Institute of Medical Science · Sultanpur
          </span>
        ) : null}
      </span>
    </Link>
  );
}
