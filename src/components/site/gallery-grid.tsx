"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import type { GalleryImage } from "@/lib/types";
import { cn } from "@/lib/utils";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(images.map((image) => image.category)))],
    [images],
  );
  const [filter, setFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const visible = useMemo(
    () => (filter === "All" ? images : images.filter((image) => image.category === filter)),
    [filter, images],
  );

  const close = useCallback(() => setActiveIndex(null), []);
  const step = useCallback(
    (direction: 1 | -1) => {
      setActiveIndex((current) => {
        if (current === null) return current;
        return (current + direction + visible.length) % visible.length;
      });
    },
    [visible.length],
  );

  useEffect(() => {
    if (activeIndex === null) return;
    closeRef.current?.focus();
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [activeIndex, close, step]);

  if (images.length === 0) {
    return (
      <div className="border border-dashed border-line-dark px-6 py-14 text-center text-sm text-moss">
        Photographs will be published here as the institute adds them.
      </div>
    );
  }

  const active = activeIndex !== null ? visible[activeIndex] : null;

  return (
    <div>
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line pb-4">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setFilter(category)}
            aria-pressed={filter === category}
            className={cn(
              "shrink-0 border px-3.5 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.12em] transition",
              filter === category
                ? "border-forest bg-forest text-paper"
                : "border-line text-moss hover:border-forest/40 hover:text-forest",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {visible.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-cream text-left"
            aria-label={`Open photograph: ${image.alt}`}
          >
            <div className={cn("relative w-full", index % 5 === 0 ? "aspect-[4/3]" : "aspect-square")}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-forest-deep/0 transition-colors duration-300 group-hover:bg-forest-deep/15" />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center bg-paper/90 text-forest opacity-0 transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-4 w-4" aria-hidden />
              </span>
            </div>
            <span className="block border-t border-line px-3 py-2.5">
              <span className="block text-[0.8rem] leading-snug text-ink">{image.caption || image.alt}</span>
              <span className="mt-0.5 block text-[0.62rem] uppercase tracking-[0.14em] text-gold">
                {image.category}
              </span>
            </span>
          </button>
        ))}
      </div>

      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.alt}
          className="fixed inset-0 z-[70] flex flex-col bg-ink/95 p-4 sm:p-6"
        >
          <div className="flex items-center justify-between text-paper">
            <p className="text-xs uppercase tracking-[0.16em] text-paper/60">
              {activeIndex !== null ? activeIndex + 1 : 1} / {visible.length}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              className="inline-flex h-10 w-10 items-center justify-center border border-paper/25 text-paper transition hover:bg-paper/10"
              aria-label="Close photograph"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>

          <div className="relative mt-4 flex-1">
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="95vw"
              className="object-contain"
              priority
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 pt-4 text-paper">
            <div>
              <p className="font-serif text-lg">{active.caption || active.alt}</p>
              <p className="mt-0.5 text-[0.65rem] uppercase tracking-[0.16em] text-gold-soft">
                {active.category}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-paper/25 transition hover:bg-paper/10"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                className="inline-flex h-10 w-10 items-center justify-center border border-paper/25 transition hover:bg-paper/10"
                aria-label="Next photograph"
              >
                <ChevronRight className="h-5 w-5" aria-hidden />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
