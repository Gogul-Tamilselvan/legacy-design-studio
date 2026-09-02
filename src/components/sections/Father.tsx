import { Reveal, RevealImage } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { images } from "@/lib/site-data";

const points = [
  {
    n: "01",
    title: "Role in the company",
    body: "Founder and Managing Director. He leads execution, vendor relationships and quality control across every project the studio takes on.",
  },
  {
    n: "02",
    title: "Experience",
    body: "Three decades on site — from single-room renovations in the nineties to nine-figure turnkey residences and commercial fit-outs today.",
  },
  {
    n: "03",
    title: "Achievements",
    body: "Over 200 completed projects, a permanent craftsmen network of 60+ specialists, and a client base built almost entirely on referral.",
  },
  {
    n: "04",
    title: "Vision",
    body: "That a client should never have to supervise their own project. Deliver it right, deliver it on time, and let the work speak for the next decade.",
  },
];

export function Father() {
  return (
    <section id="legacy" className="bg-sand px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-16 lg:grid-cols-[1fr_0.85fr] lg:gap-24">
          <div>
            <p className="eyebrow">Founder</p>
            <SplitLines
              lines={["Ramanathan", "Subramanian"]}
              className="mt-6"
              lineClassName="font-display text-5xl font-light leading-[1.02] md:text-7xl"
            />
            <Reveal className="mt-6 space-y-6" items>
              <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">
                Founder & Managing Director · Since {1994}
              </p>
              <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted-foreground">
                He started with one carpenter, one measuring tape and a rented workshop in Teynampet. Thirty-one years
                later, the same discipline governs every site we run: measure twice, specify honestly, and never hand
                over work you would not accept in your own home.
              </p>
            </Reveal>

            <Reveal className="mt-14 divide-y divide-border border-y border-border" items stagger={0.08}>
              {points.map((p) => (
                <div key={p.n} className="grid gap-2 py-7 sm:grid-cols-[auto_1fr] sm:gap-8">
                  <span className="font-display text-2xl text-bronze">{p.n}</span>
                  <div>
                    <p className="text-sm uppercase tracking-[0.18em]">{p.title}</p>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted-foreground">{p.body}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="relative">
            <RevealImage
              src={images.portraitFather}
              alt="Ramanathan Subramanian, founder and managing director of Aadesh Interiors"
              width={1024}
              height={1280}
              className="h-[560px] w-full md:h-[760px]"
            />
            <div className="mt-4 flex items-center gap-4">
              <span className="h-px flex-1 bg-bronze" />
              <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">31 years on site</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
