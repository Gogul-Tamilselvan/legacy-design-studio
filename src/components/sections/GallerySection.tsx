"use client";

import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { RevealImage } from "@/components/Reveal";
import { gallery } from "@/lib/site-data";

export function GallerySection() {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (open === null) return;
      if (e.key === "ArrowRight") setOpen((i) => ((i ?? 0) + 1) % gallery.length);
      if (e.key === "ArrowLeft") setOpen((i) => ((i ?? 0) - 1 + gallery.length) % gallery.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="gallery" className="flex min-h-screen flex-col justify-center bg-background px-6 py-28 md:px-12 md:py-40">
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
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Finished interiors, close details, material studies and the studio at work.
          </p>
        </div>

        <div className="mt-16 columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {gallery.map((g, i) => (
            <button key={i} onClick={() => setOpen(i)} className="group block w-full break-inside-avoid text-left">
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

      {open !== null && (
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
              setOpen((i) => ((i ?? 0) - 1 + gallery.length) % gallery.length);
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-background transition-colors hover:text-bronze sm:left-4"
          >
            <ChevronLeft className="h-7 w-7" strokeWidth={1.25} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpen((i) => ((i ?? 0) + 1) % gallery.length);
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
            <img
              src={gallery[open]!.src}
              alt={gallery[open]!.alt}
              className="mx-auto max-h-[70vh] w-auto max-w-full object-contain sm:max-w-[60vw] lg:max-w-[40vw]"
            />
            <figcaption className="mt-4 text-center text-xs uppercase tracking-[0.2em] text-background/60">
              {gallery[open]!.alt}
              <span className="tabular ml-3 text-background/40">
                {String(open + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
