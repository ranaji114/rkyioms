import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  aside,
  className,
  tone = "dark",
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: string;
  align?: "left" | "center";
  aside?: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-6",
        aside ? "lg:flex-row lg:items-end lg:justify-between" : "",
        className,
      )}
    >
      <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "")}>
        {eyebrow ? (
          <p className={cn("eyebrow", align === "center" ? "justify-center" : "")}>{eyebrow}</p>
        ) : null}
        <h2
          className={cn(
            "mt-4 text-[1.85rem] leading-[1.15] sm:text-4xl lg:text-[2.6rem]",
            tone === "light" ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
        {intro ? (
          <p
            className={cn(
              "mt-4 text-[0.975rem] leading-relaxed sm:text-base",
              tone === "light" ? "text-paper/75" : "text-moss",
            )}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
