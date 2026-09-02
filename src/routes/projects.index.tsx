import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SplitLines } from "@/components/SplitLines";
import { ProjectCard } from "@/components/ProjectCard";
import { projects, categories } from "@/lib/site-data";

const title = "Projects — Aadesh Interiors, Chennai";
const description =
  "Selected interior design case studies: penthouses, villas, apartments, workspaces and hospitality interiors delivered by Aadesh Interiors.";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [filter, setFilter] = useState("All");
  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="bg-background px-6 pb-32 pt-40 md:px-12 md:pt-52">
      <div className="mx-auto max-w-[1600px]">
        <p className="eyebrow">Portfolio</p>
        <SplitLines
          lines={["Every project is", "a different question."]}
          className="mt-6"
          lineClassName="font-display text-4xl font-light leading-[1.05] md:text-7xl"
        />

        <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 border-b border-border pb-6">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`text-[0.68rem] uppercase tracking-[0.22em] transition-colors duration-500 ${
                filter === c ? "text-bronze" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {list.map((p, i) => (
            <div key={p.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
