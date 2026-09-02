import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/lib/site-data";

export function PortfolioPreview() {
  const featured = projects.slice(0, 4);

  return (
    <section id="projects" className="bg-background px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <SplitLines
              lines={["Projects"]}
              className="mt-5"
              lineClassName="font-display text-5xl font-light md:text-7xl"
            />
          </div>
          <Link
            to="/projects"
            className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-bronze"
          >
            All projects
            <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.25} />
          </Link>
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
          {featured.map((p, i) => (
            <div key={p.slug} className={i % 2 === 1 ? "md:mt-24" : ""}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
