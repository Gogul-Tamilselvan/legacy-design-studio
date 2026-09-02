import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { RevealImage } from "@/components/Reveal";
import type { Project } from "@/lib/site-data";

export function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
    const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <Link
      ref={ref}
      to="/projects/$slug"
      params={{ slug: project.slug }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group block transition-transform duration-500 ease-out will-change-transform"
    >
      <div className="relative overflow-hidden">
        <RevealImage
          src={project.cover}
          alt={`${project.name} — ${project.type} in ${project.location}`}
          width={1600}
          height={1100}
          className={large ? "aspect-[16/10]" : "aspect-[4/3]"}
          imgClassName="transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 veil opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        <span className="pointer-events-none absolute bottom-6 left-6 translate-y-3 text-[0.65rem] uppercase tracking-[0.24em] text-background opacity-0 transition-all duration-700 group-hover:translate-y-0 group-hover:opacity-100">
          View case study
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6 border-t border-border pt-4">
        <div>
          <h3 className="font-display text-2xl font-light md:text-3xl">{project.name}</h3>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">{project.location}</p>
        </div>
        <p className="shrink-0 text-right text-xs uppercase tracking-[0.18em] text-bronze">
          {project.type}
          <span className="mt-1 block text-muted-foreground">{project.year}</span>
        </p>
      </div>
    </Link>
  );
}
