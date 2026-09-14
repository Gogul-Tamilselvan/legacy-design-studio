import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { RevealImage, Reveal } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { fetchProjectBySlug, fetchPublishedProjects } from "@/lib/supabase/projects";
import { RawHead } from "@/components/RawHead";
import type { Project } from "@/lib/supabase/types";

// Projects are managed in the admin (Supabase), so render dynamically.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let project: Project | null = null;
  try {
    project = await fetchProjectBySlug(slug);
  } catch {
    project = null;
  }

  if (!project) {
    return { title: "Project not found — Aadesh & Associates", robots: { index: false } };
  }

  const title = `${project.name} — ${project.category} | Aadesh & Associates`;
  const description = project.description || `${project.program} in ${project.location}`;
  return {
    title,
    description,
    openGraph: { title, description, type: "article" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let project: Project | null = null;
  let all: Project[] = [];
  try {
    [project, all] = await Promise.all([fetchProjectBySlug(slug), fetchPublishedProjects()]);
  } catch {
    project = null;
  }
  if (!project) notFound();

  const related = all.filter((p) => p.slug !== project!.slug).slice(0, 4);

  const specs = [
    { k: "Program", v: project.program },
    { k: "Area", v: project.area },
    { k: "Location", v: project.location },
    { k: "Status", v: project.status },
  ].filter((s) => s.v);

  return (
    <article className="bg-background pb-28">
      {project.head_html ? <RawHead html={project.head_html} /> : null}
      {/* ── Hero: cover with overlaid meta + title ─────────────── */}
      <section className="relative h-[70vh] min-h-[460px] w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project.cover} alt={project.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="veil absolute inset-0" />
        <div className="relative mx-auto flex h-full max-w-[1300px] flex-col justify-between px-6 pb-14 pt-32 md:px-12">
          <Link
            href="/projects"
            className="group inline-flex w-fit items-center gap-3 text-xs uppercase tracking-[0.24em] text-background/70"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.25} />
            All projects
          </Link>
          <div>
            <p className="text-[0.7rem] uppercase tracking-[0.28em] text-background/75">
              {[project.category, project.location, project.year].filter(Boolean).join(" — ")}
            </p>
            <SplitLines
              lines={[project.name]}
              className="mt-4 max-w-4xl"
              lineClassName="font-display text-4xl font-semibold leading-[1.02] text-background md:text-7xl"
            />
          </div>
        </div>
      </section>

      {/* ── Spec row ───────────────────────────────────────────── */}
      {specs.length > 0 && (
        <section className="border-b border-border">
          <div className="mx-auto grid max-w-[1300px] grid-cols-2 gap-x-8 gap-y-8 px-6 py-12 md:grid-cols-4 md:px-12">
            {specs.map((s) => (
              <div key={s.k}>
                <p className="text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground">{s.k}</p>
                <p className="mt-2 font-display text-lg font-semibold text-ink md:text-xl">{s.v}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Story: image + narrative + materials ───────────────── */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1300px] gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            {project.story_image || project.cover ? (
              <RevealImage
                src={project.story_image || project.cover}
                alt={`${project.name} — view`}
                className={`img-edge w-full ${project.aspect_ratio || "aspect-[4/3]"}`}
              />
            ) : null}
          </Reveal>

          <Reveal>
            <p className="eyebrow">Story</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-ink md:text-4xl">{project.name}</h2>
            {project.description && (
              <p className="mt-6 whitespace-pre-line text-base leading-[1.85] text-muted-foreground md:text-lg">
                {project.description}
              </p>
            )}

            {project.materials.length > 0 && (
              <div className="mt-10 border-t border-border pt-8">
                <p className="eyebrow">Materials</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  {project.materials.map((m) => (
                    <span
                      key={m}
                      className="rounded-full border border-border px-4 py-2 text-[0.62rem] uppercase tracking-[0.18em] text-foreground/80"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* ── Gallery ────────────────────────────────────────────── */}
      {project.gallery.length > 0 && (
        <section className="border-t border-border px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto grid max-w-[1300px] gap-6 md:grid-cols-2 md:gap-8">
            {project.gallery.map((src, i) => (
              <RevealImage
                key={i}
                src={src}
                alt={`${project.name} — view ${i + 1}`}
                className={`img-edge ${i % 3 === 0 ? "aspect-[16/10] md:col-span-2" : "aspect-[4/5]"}`}
              />
            ))}
          </div>
        </section>
      )}

      {/* ── Related projects ───────────────────────────────────── */}
      {related.length > 0 && (
        <section className="border-t border-border px-6 py-16 md:px-12 md:py-20">
          <div className="mx-auto max-w-[1300px]">
            <p className="eyebrow">Related</p>
            <div className="mt-8 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {related.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="group relative block overflow-hidden">
                  <div className="relative aspect-[3/5] w-full overflow-hidden bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.cover}
                      alt={p.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/90 to-transparent" />
                    <p className="absolute inset-x-0 bottom-0 p-4 text-[0.58rem] uppercase tracking-[0.22em] text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0_/_0.7)]">
                      {p.category}
                    </p>
                    <h3 className="absolute inset-x-0 bottom-6 p-4 font-display text-base font-semibold leading-tight text-background">
                      {p.name}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
