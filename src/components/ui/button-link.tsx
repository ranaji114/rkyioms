import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "border border-forest bg-forest text-paper shadow-[0_10px_22px_-14px_rgba(8,125,121,0.8)] hover:-translate-y-0.5 hover:bg-forest-deep hover:border-forest-deep",
  outline:
    "border border-forest/25 bg-white/70 text-forest hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-paper",
  light:
    "border border-paper bg-paper text-forest hover:-translate-y-0.5 hover:border-gold-pale hover:bg-gold-pale",
  ghost:
    "border border-paper/30 bg-paper/5 text-paper hover:-translate-y-0.5 hover:border-paper/60 hover:bg-paper/15",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  icon,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  icon?: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[0.78rem] font-semibold uppercase tracking-[0.12em] transition-all duration-200",
        styles[variant],
        className,
      )}
      {...rest}
    >
      {children}
      {icon}
    </Link>
  );
}
