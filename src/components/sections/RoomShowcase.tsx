import { lazy, Suspense, useState } from "react";
import { ClientOnly } from "@/components/ClientOnly";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { finishes } from "@/components/three/RoomScene";
import { images } from "@/lib/site-data";

const RoomScene = lazy(() => import("@/components/three/RoomScene"));

export function RoomShowcase() {
  const [index, setIndex] = useState(0);
  const finish = finishes[index] ?? finishes[0]!;

  return (
    <section className="bg-background px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">3D visualization</p>
            <SplitLines
              lines={["Experience the", "space before it exists"]}
              className="mt-5"
              lineClassName="font-display text-4xl font-light leading-[1.06] md:text-6xl"
            />
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Drag to orbit the room. Switch the material palette and watch the space change — this is exactly how we
            review finishes with clients before a single order is placed.
          </p>
        </div>

        <Reveal className="mt-14">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-border bg-sand md:aspect-[16/8]">
            <ClientOnly
              fallback={
                <img
                  src={images.heroInterior}
                  alt="Interior visualization preview"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              }
            >
              <Suspense
                fallback={
                  <div className="flex h-full items-center justify-center">
                    <span className="eyebrow">Loading scene…</span>
                  </div>
                }
              >
                <RoomScene finish={finish} />
              </Suspense>
            </ClientOnly>

            <div className="pointer-events-none absolute left-6 top-6">
              <p className="text-[0.65rem] uppercase tracking-[0.24em] text-foreground/60">Drag to orbit</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {finishes.map((f, i) => (
            <button
              key={f.id}
              onClick={() => setIndex(i)}
              className={`flex items-center gap-3 border px-4 py-3 text-[0.68rem] uppercase tracking-[0.2em] transition-colors duration-500 ${
                index === i ? "border-foreground bg-foreground text-background" : "border-border hover:border-bronze"
              }`}
            >
              <span className="h-4 w-4 rounded-full" style={{ backgroundColor: f.swatch }} />
              {f.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
