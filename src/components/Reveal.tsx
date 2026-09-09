"use client";

import { createElement, useRef, type ElementType, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  delay?: number;
  y?: number;
  stagger?: number;
  /** animate direct children instead of the container */
  items?: boolean;
};

/** Elegant fade + rise reveal driven by ScrollTrigger. */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  delay = 0,
  y = 28,
  stagger = 0.09,
  items = false,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      initMotion();
      const el = ref.current;
      if (!el) return;
      const targets = items ? Array.from(el.children) : [el];
      if (prefersReducedMotion()) {
        gsap.set(targets, { opacity: 1, y: 0 });
        return;
      }
      gsap.set(targets, { opacity: 0, y });
      let tween: gsap.core.Tween | null = null;
      const id = requestAnimationFrame(() => {
        tween = gsap.fromTo(
          targets,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            delay,
            stagger,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          },
        );
      });

      return () => {
        cancelAnimationFrame(id);
        tween?.scrollTrigger?.kill();
        tween?.kill();
      };
    },
    { scope: ref },
  );

  return createElement(Tag, { ref, className }, children);
}

/** Image container that reveals with a clip-path wipe and a slow scale-down. */
export function RevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  width,
  height,
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      initMotion();
      const img = el.querySelector("img");
      if (prefersReducedMotion()) {
        gsap.set([el, img], { clipPath: "inset(0%)", scale: 1 });
        return;
      }
      gsap.set(el, { clipPath: "inset(0% 0% 100% 0%)" });
      gsap.set(img, { scale: 1.22 });
      let tl: gsap.core.Timeline | null = null;
      const id = requestAnimationFrame(() => {
        tl = gsap
          .timeline({ scrollTrigger: { trigger: el, start: "top 90%", once: true } })
          .fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: "power3.inOut" })
          .fromTo(img, { scale: 1.22 }, { scale: 1, duration: 1.6, ease: "power3.out" }, 0);
      });

      return () => {
        cancelAnimationFrame(id);
        tl?.scrollTrigger?.kill();
        tl?.kill();
      };
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
