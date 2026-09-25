"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Shuffle } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { RevealImage } from "@/components/Reveal";
import { allGalleryImages, getRandomGalleryImages, type GalleryItem } from "@/lib/gallery-images";

const GALLERY_CACHE_KEY = "aadesh_gallery_items_v2";

export function GallerySection() {
  // Always initialize with identical curated slice so SSR and first client hydration render match 100%
  const [items, setItems] = useState<GalleryItem[]>(() => allGalleryImages.slice(0, 16));
  const [open, setOpen] = useState<number | null>(null);

  // Restore user shuffled selection safely in useEffect after hydration is complete
  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(GALLERY_CACHE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length === 16) {
          setItems(parsed);
        }
      }
    } catch {}
  }, []);

  // Pre-decode the selected gallery images into browser cache
  useEffect(() => {
    items.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, [items]);

  // Preload adjacent images when modal is open for zero-delay navigation
  useEffect(() => {
    if (open === null) return;
    const nextIdx = (open + 1) % items.length;
    const prevIdx = (open - 1 + items.length) % items.length;
    [nextIdx, prevIdx].forEach((idx) => {
      if (items[idx]) {
        const pre = new Image();
        pre.src = items[idx]!.src;
      }
    });
  }, [open, items]);

  const handleShuffle = () => {
    const fresh = getRandomGalleryImages(16);
    setItems(fresh);
    try {
      window.sessionStorage.setItem(GALLERY_CACHE_KEY, JSON.stringify(fresh));
    } catch {}
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (open === null) return;
      if (e.key === "ArrowRight") setOpen((i) => ((i ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft") setOpen((i) => ((i ?? 0) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <section id="gallery" className="flex min-h-screen flex-col justify-center bg-background px-6 py-20 md:px-12 md:py-28">
      <div className="mx-auto w-full max-w-[1300px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Gallery</p>
            <SplitLines
              lines={["Details, materials", "and the work behind them"]}
              className="mt-5"
              lineClassName="font-display text-4xl font-semibold leading-[1.06] md:text-6xl"
            />
          </div>
          <div className="flex flex-col items-start gap-4 md:items-end">
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:text-right">
              Finished interiors, close details, material studies and the studio at work.
            </p>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3.5 py-1.5 text-xs text-muted-foreground backdrop-blur-sm transition-colors hover:border-bronze hover:text-ink"
              title="Shuffle images from studio archive"
            >
              <Shuffle className="h-3.5 w-3.5 text-bronze" />
              <span>Shuffle Images</span>
            </button>
          </div>
        </div>

        <div className="mt-16 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {items.map((g, i) => (
            <button key={`${g.src}-${i}`} onClick={() => setOpen(i)} className="group block w-full break-inside-avoid text-left">
              <RevealImage
                src={g.src}
                alt={g.alt}
                className={g.tall ? "aspect-[3/4]" : "aspect-[4/3]"}
                imgClassName="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>
      </div>

      {open !== null && items[open] && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setOpen(null)}
        >
          <button
            onClick={() => setOpen(null)}
            aria-label="Close gallery"
            className="absolute right-2 top-2 flex h-12 w-12 items-center justify-center text-background transition-colors hover:text-bronze sm:right-4 sm:top-4"
          >
            <X className="h-6 w-6" strokeWidth={1.25} />
          </button>

          {/* Prev / next — on-screen touch controls */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen((i) => ((i ?? 0) - 1 + items.length) % items.length);
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-background transition-colors hover:text-bronze sm:left-4"
          >
            <ChevronLeft className="h-7 w-7" strokeWidth={1.25} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen((i) => ((i ?? 0) + 1) % items.length);
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-background transition-colors hover:text-bronze sm:right-4"
          >
            <ChevronRight className="h-7 w-7" strokeWidth={1.25} />
          </button>

          <figure
            className="flex max-h-full flex-col items-center px-14 sm:px-16"
            onClick={(e) => e.stopPropagation()}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={items[open]!.src}
              alt={items[open]!.alt}
              className="mx-auto max-h-[70vh] w-auto max-w-full object-contain sm:max-w-[60vw] lg:max-w-[40vw]"
            />
            <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-background/60">
              {items[open]!.alt}
              <span className="tabular ml-3 text-background/40">
                {String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
