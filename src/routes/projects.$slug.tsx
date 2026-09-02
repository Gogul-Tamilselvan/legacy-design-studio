import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { RevealImage, Reveal } from "@/components/Reveal";
import { SplitLines } from "@/components/SplitLines";
import { projects } from "@/lib/site-data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project not found — Aadesh Interiors" }, { name: "robots", content: "noindex" }] };
    }
    const { project } = loaderData;
    const title = `${project.name} — ${project.type} | Aadesh Interiors`;
    return {
      meta: [
        { title },
        { name: "description", content: project.concept },
        { property: "og:title", content: title },
        { property: "og:description", content: project.concept },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProjectPage,
});

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length]!;

  return (
    <article className="bg-background pb-32 pt-32 md:pt-40">
      <div className="mx-auto max-w-[1600px] px-6 md:px-12">
        <Link to="/projects" className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-muted-foreground">
          <ArrowLeft className="h-4 w-4 transition-transform duration-500 group-hover:-translate-x-1" strokeWidth={1.25} />
          All projects
        </Link>

        <p className="eyebrow mt-12">{project.type}</p>
        <SplitLines
          lines={[project.name]}
          className="mt-5"
          lineClassName="font-display text-5xl font-light md:text-8xl"
        />
        <p className="mt-8 max-w-3xl font-display text-2xl font-light italic text-muted-foreground md:text-3xl">
          {project.concept}
        </p>
      </div>

      <div className="mt-16 px-6 md:px-12">
        <div className="mx-auto max-w-[1600px]">
          <RevealImage
            src={project.cover}
            alt={`${project.name}, ${project.type} in ${project.location}`}
            className="aspect-[16/9]"
            priority
          />
        </div>
      </div>

      <div className="mx-auto mt-20 grid max-w-[1600px] gap-14 px-6 md:px-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="grid grid-cols-2 gap-8 self-start border-t border-foreground/20 pt-8" items>
          {[
            { k: "Location", v: project.location },
            { k: "Year", v: project.year },
            { k: "Area", v: project.area },
            { k: "Category", v: project.category },
          ].map((m) => (
            <div key={m.k}>
              <p className="eyebrow">{m.k}</p>
              <p className="mt-2 font-display text-xl font-light">{m.v}</p>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <p className="text-base leading-[1.85] text-muted-foreground md:text-lg">{project.description}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {project.materials.map((m) => (
              <span key={m} className="border border-border px-4 py-2 text-[0.65rem] uppercase tracking-[0.2em]">
                {m}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mx-auto mt-28 max-w-[1600px] px-6 md:px-12">
        <p className="eyebrow">Case study</p>
        <div className="mt-10 border-t border-border">
          {project.stages.map((s) => (
            <Reveal key={s.label}>
              <div className="grid gap-4 border-b border-border py-10 md:grid-cols-[auto_1fr_2fr] md:gap-12">
                <span className="font-display text-lg text-bronze">{s.label}</span>
                <h2 className="font-display text-3xl font-light md:text-4xl">{s.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-24 grid max-w-[1600px] gap-8 px-6 md:grid-cols-2 md:px-12">
        {project.gallery.map((src, i) => (
          <RevealImage
            key={i}
            src={src}
            alt={`${project.name} interior view ${i + 1}`}
            className={i % 3 === 0 ? "aspect-[4/5] md:col-span-2 md:aspect-[16/9]" : "aspect-[4/5]"}
          />
        ))}
      </div>

      <div className="mx-auto mt-32 max-w-[1600px] px-6 md:px-12">
        <Link
          to="/projects/$slug"
          params={{ slug: next.slug }}
          className="group flex flex-col gap-6 border-t border-foreground/20 pt-10 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="eyebrow">Next project</p>
            <p className="mt-4 font-display text-4xl font-light transition-colors duration-500 group-hover:text-bronze md:text-6xl">
              {next.name}
            </p>
          </div>
          <ArrowUpRight
            className="h-10 w-10 text-bronze transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2"
            strokeWidth={0.75}
          />
        </Link>
      </div>
    </article>
  );
}
