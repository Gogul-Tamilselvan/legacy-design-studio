import { SplitLines } from "@/components/SplitLines";
import { ProjectCard } from "@/components/ProjectCard";
import { ActionButton } from "@/components/ActionButton";
import { projects } from "@/lib/site-data";

export function PortfolioPreview() {
  const featured = projects.slice(0, 4);

  return (
    <section id="projects" className="bg-background px-6 py-28 md:px-12 md:py-40">
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Selected work</p>
            <SplitLines
              lines={["Projects"]}
              className="mt-5"
              lineClassName="font-display text-5xl font-semibold md:text-7xl"
            />
          </div>
          <ActionButton href="/projects">All projects</ActionButton>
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
