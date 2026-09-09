"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

/**
 * Split call to action made of two SEPARATE solid pills with a gap between
 * them: a square icon cell (with an arrow) and a label cell. Uses the site
 * theme tokens.
 *
 *   ┌───┐  ┌──────────────────┐
 *   │ ↗ │  │   EXPLORE PROJECT│
 *   └───┘  └──────────────────┘
 *
 * `tone`:
 *   - "solid" (default): filled ink pills on light sections.
 *   - "invert": filled paper pills on dark sections (Hero, Contact) that sit on the ink.
 */
type Tone = "solid" | "invert";

type BaseProps = {
  children: ReactNode;
  tone?: Tone;
  className?: string;
};

const toneClasses: Record<Tone, string> = {
  solid:
    "[&_.ab-cell]:bg-foreground [&_.ab-cell]:text-background " +
    // label darkens, arrow cell warms to bronze on hover
    "hover:[&_.ab-label]:bg-charcoal hover:[&_.ab-arrow]:bg-bronze hover:[&_.ab-arrow]:text-background",
  invert:
    "[&_.ab-cell]:bg-background [&_.ab-cell]:text-foreground " +
    "hover:[&_.ab-label]:bg-sand hover:[&_.ab-arrow]:bg-bronze hover:[&_.ab-arrow]:text-background",
};

function shell(tone: Tone, className: string) {
  return [
    "group inline-flex items-stretch gap-1 font-medium uppercase tracking-[0.24em]",
    "text-[0.7rem] leading-none",
    // whole-button lift on hover, tactile press on active
    "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
    "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0",
    toneClasses[tone],
    className,
  ].join(" ");
}

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      <span
        className="ab-cell ab-arrow flex w-11 shrink-0 items-center justify-center overflow-hidden rounded-md
                   transition-colors duration-500 group-hover:translate-x-0.5"
      >
        <ArrowUpRight
          className="h-4 w-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
                     group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:rotate-45"
          strokeWidth={1.5}
        />
      </span>
      <span className="ab-cell ab-label relative flex items-center overflow-hidden rounded-md px-6 py-4 transition-colors duration-500">
        <span className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-px">
          {children}
        </span>
      </span>
    </>
  );
}

type LinkProps = BaseProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "className" | "children"
  >;

type ButtonProps = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & { href?: undefined };

export function ActionButton(props: LinkProps | ButtonProps) {
  const { children, tone = "solid", className = "" } = props;

  if ("href" in props && props.href !== undefined) {
    const { href, tone: _t, className: _c, children: _ch, ...rest } = props as LinkProps;
    return (
      <Link href={href} className={shell(tone, className)} {...rest}>
        <Inner>{children}</Inner>
      </Link>
    );
  }

  const { tone: _t, className: _c, children: _ch, ...rest } = props as ButtonProps;
  return (
    <button className={shell(tone, className)} {...rest}>
      <Inner>{children}</Inner>
    </button>
  );
}
