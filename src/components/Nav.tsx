"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { Menu, X, ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { gsap, initMotion, prefersReducedMotion } from "@/lib/motion";
import { ActionButton } from "@/components/ActionButton";
import { studio, services, projects, categories } from "@/lib/site-data";

type MegaKind = "services" | "projects";

type NavLink = {
  label: string;
  to: string;
  mega?: MegaKind;
};

const links: NavLink[] = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services", mega: "services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

const projectCategories = categories.filter((c) => c !== "All");
// Featured service shown in the Services mega panel.
const featuredService = services[0];

export function Nav() {
  const [atTop, setAtTop] = useState(true);
  // Whether the bar is hidden by the scroll-direction logic.
  const [hidden, setHidden] = useState(false);
  // Whether the hero has been scrolled past (homepage only).
  const [pastHero, setPastHero] = useState(false);
  const lastYRef = useRef(0);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<MegaKind | null>(null);
  // Content actually painted in the panel. Lags `mega` on close so the panel
  // can fade out smoothly before it unmounts its content.
  const [renderedMega, setRenderedMega] = useState<MegaKind | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<MegaKind | null>(null);
  // Portal target only exists after mount (client-side), so gate rendering.
  const [mounted, setMounted] = useState(false);
  // Slug of the service currently hovered in the mega list — drives the
  // featured promo image. Null falls back to the default featured service.
  const [hoveredService, setHoveredService] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const overHero = isHome && atTop;
  const scrolled = !overHero || mega !== null;

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Reset direction tracking whenever the route changes.
    lastYRef.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y <= 40);

      // On the homepage the hero occupies the first viewport; the bar only
      // becomes eligible to show once you've scrolled past it. Other pages
      // have no hero, so the bar is eligible immediately.
      const heroEnd = isHome ? window.innerHeight * 0.9 : 0;
      const past = y > heroEnd;

      const last = lastYRef.current;
      const delta = y - last;

      setPastHero((wasPast) => {
        if (!past) {
          // Still in the hero → keep hidden (handled by overHero/pastHero).
          setHidden(false);
        } else if (!wasPast) {
          // Just crossed the end of the hero → reveal the bar immediately.
          setHidden(false);
        } else if (Math.abs(delta) > 6) {
          // Past the hero → hide on scroll-down, show on scroll-up.
          setHidden(delta > 0);
        }
        return past;
      });

      lastYRef.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  // Close menus whenever the route changes.
  useEffect(() => {
    setOpen(false);
    setMega(null);
    setMobileExpanded(null);
    setHoveredService(null);
  }, [pathname]);

  // Reset the hovered service when the panel fully closes.
  useEffect(() => {
    if (!mega) setHoveredService(null);
  }, [mega]);

  // While the mobile menu is open: lock body scroll and allow Escape to close.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // Escape closes the mega menu on desktop.
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMega(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mega]);

  // Keep panel content mounted while opening; on open, sync it immediately.
  useEffect(() => {
    if (mega) setRenderedMega(mega);
  }, [mega]);

  // Smoothly reveal / dismiss the mega panel and stagger its contents.
  useGSAP(
    () => {
      const el = megaRef.current;
      if (!el) return;
      initMotion();
      const items = el.querySelectorAll<HTMLElement>("[data-mega-item]");

      // Opening (or switching between panels).
      if (mega) {
        if (prefersReducedMotion()) {
          gsap.set([el, ...Array.from(items)], { opacity: 1, y: 0, clearProps: "transform" });
          return;
        }
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo(el, { opacity: 0, y: -8 }, { opacity: 1, y: 0, duration: 0.45 }).fromTo(
          items,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, stagger: 0.035 },
          0.08,
        );
        return;
      }

      // Closing — fade the panel out, then drop its content.
      if (renderedMega) {
        if (prefersReducedMotion()) {
          setRenderedMega(null);
          return;
        }
        gsap.to(el, {
          opacity: 0,
          y: -8,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => setRenderedMega(null),
        });
      }
    },
    { dependencies: [mega], scope: headerRef },
  );

  // Service shown in the featured promo: the hovered one, else the default.
  const activeService = (hoveredService && services.find((s) => s.slug === hoveredService)) || featuredService;

  const isActive = (to: string) => (to === "/" ? pathname === "/" : pathname.startsWith(to));

  // Hover intent helpers so the panel doesn't flicker between trigger and panel.
  const openMega = (kind: MegaKind) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(kind);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(null), 140);
  };

  // Visibility of the bar:
  //  - keep it up whenever a menu (mobile or mega) is open;
  //  - on the homepage hero (before scrolling past it) it stays hidden;
  //  - past the hero, hide on scroll-down and reveal on scroll-up.
  const menuOpen = open || mega !== null;
  const barHidden = !menuOpen && (overHero || (isHome && !pastHero) || hidden);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        barHidden ? "md:-translate-y-full" : "translate-y-0"
      } ${
        scrolled
          ? "border-b border-border bg-background/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
      onMouseLeave={scheduleClose}
    >
      {/* Context strip — collapses to zero height once scrolled. */}
      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          scrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-[1300px] items-center justify-between px-6 pt-3 md:px-12">
          <p className="text-[0.58rem] uppercase tracking-[0.28em] text-background/60">
            Coimbatore · Est. {studio.founded}
          </p>
          <p className="hidden items-center gap-2 text-[0.58rem] uppercase tracking-[0.28em] text-background/60 sm:flex">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-bronze" />
            Currently accepting projects
          </p>
        </div>
      </div>

      <div
        className={`mx-auto flex max-w-[1300px] items-center justify-between px-6 transition-[padding] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:px-12 ${
          scrolled ? "py-4" : "py-4 md:py-5"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="group flex items-center" aria-label="Aadesh & Associates — home">
          <Image
            src="/logo.webp"
            alt="Aadesh & Associates"
            width={2200}
            height={520}
            priority
            className={`w-auto transition-[filter,height] duration-500 ${
              scrolled ? "h-9 md:h-10 [filter:invert(1)]" : "h-9 md:h-11"
            }`}
          />
        </Link>

        {/* Center nav */}
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => {
            const active = isActive(l.to);
            const hasMega = Boolean(l.mega);
            const isMegaOpen = mega === l.mega;
            return (
              <div
                key={l.label}
                className="flex items-center"
                onMouseEnter={() => (hasMega ? openMega(l.mega!) : setMega(null))}
              >
                <Link
                  href={l.to}
                  aria-current={active ? "page" : undefined}
                  aria-haspopup={hasMega || undefined}
                  aria-expanded={hasMega ? isMegaOpen : undefined}
                  onFocus={() => (hasMega ? openMega(l.mega!) : setMega(null))}
                  className={`group relative flex items-center gap-1.5 text-[0.72rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
                    scrolled
                      ? active || isMegaOpen
                        ? "text-bronze"
                        : "text-foreground/70 hover:text-foreground"
                      : active
                        ? "text-bronze [text-shadow:0_1px_8px_rgb(61_50_41_/_0.45)]"
                        : "text-background/75 [text-shadow:0_1px_8px_rgb(61_50_41_/_0.45)] hover:text-background"
                  }`}
                >
                  <span className="relative">
                    {l.label}
                    {/* Bronze underline: full width when active, grows from left on hover. */}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-bronze transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        active || isMegaOpen ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </span>
                  {hasMega && (
                    <ChevronDown
                      className={`h-3 w-3 transition-transform duration-300 ${isMegaOpen ? "rotate-180" : ""}`}
                      strokeWidth={2}
                    />
                  )}
                </Link>
              </div>
            );
          })}
        </nav>

        {/* Right: primary CTA */}
        <div className="hidden items-center md:flex">
          <ActionButton href="/contact" size="sm" tone={scrolled ? "solid" : "invert"}>
            Start your project
          </ActionButton>
        </div>

        {/* Mobile trigger */}
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`-mr-2 flex h-11 w-11 items-center justify-center md:hidden ${
            scrolled ? "text-foreground" : "text-background [filter:drop-shadow(0_1px_6px_rgb(61_50_41_/_0.5))]"
          }`}
        >
          <Menu className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      {/* ── Desktop mega menu panel ─────────────────────────────── */}
      <div
        ref={megaRef}
        aria-hidden={!mega}
        className={`absolute inset-x-0 top-full hidden border-border bg-background/95 opacity-0 backdrop-blur-xl md:block ${
          renderedMega ? "border-b" : "invisible"
        } ${mega ? "pointer-events-auto" : "pointer-events-none"}`}
        onMouseEnter={() => mega && openMega(mega)}
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto max-w-[1300px] px-6 py-10 md:px-12">
          {/* Services panel */}
          {renderedMega === "services" && (
            <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr]">
              <div>
                <div data-mega-item className="flex items-center gap-3 border-b border-border pb-3">
                  <span className="text-[0.6rem] uppercase tracking-[0.28em] text-bronze">What we do</span>
                  <span className="tabular text-[0.6rem] uppercase tracking-[0.24em] text-muted-foreground">
                    {services.length} services
                  </span>
                </div>
                <div
                  className="mt-5 grid grid-cols-2 gap-x-8 gap-y-1"
                  onMouseLeave={() => setHoveredService(null)}
                >
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      data-mega-item
                      onMouseEnter={() => setHoveredService(s.slug)}
                      onFocus={() => setHoveredService(s.slug)}
                      className="group flex items-baseline gap-3 border-b border-border/50 py-3 transition-colors hover:border-bronze/50"
                    >
                      <span className="tabular text-[0.68rem] text-bronze">{s.n}</span>
                      <span className="text-[0.9rem] leading-snug text-foreground/85 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground">
                        {s.title}
                      </span>
                    </Link>
                  ))}
                </div>
                <Link
                  href="/services"
                  data-mega-item
                  className="mt-5 inline-flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.22em] text-foreground"
                >
                  <span className="link-underline">All services</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-bronze" strokeWidth={1.75} />
                </Link>
              </div>

              {/* Featured promo — reacts to the hovered service in the list */}
              {activeService && (
                <Link
                  href={`/services/${activeService.slug}`}
                  data-mega-item
                  className="group relative block overflow-hidden"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    {/* Stacked images crossfade as the active service changes */}
                    {services.map((s) => (
                      <Image
                        key={s.slug}
                        src={s.image}
                        alt={s.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 400px"
                        className={`object-cover transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
                          s.slug === activeService.slug ? "opacity-100" : "opacity-0"
                        }`}
                      />
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[0.58rem] uppercase tracking-[0.24em] text-bronze">
                        {hoveredService ? "Service" : "Featured service"}
                      </p>
                      {/* key forces a fresh fade-in when the caption text changes */}
                      <div key={activeService.slug} className="animate-mega-caption">
                        <p className="mt-1.5 font-display text-lg font-semibold leading-tight text-background">
                          {activeService.title}
                        </p>
                        <p className="mt-1 text-[0.8rem] leading-snug text-background/75">{activeService.tagline}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              )}
            </div>
          )}

          {/* Projects panel */}
          {renderedMega === "projects" && (
            <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
              <div>
                <div data-mega-item className="flex items-center gap-3 border-b border-border pb-3">
                  <span className="text-[0.6rem] uppercase tracking-[0.28em] text-bronze">Browse by type</span>
                </div>
                <div className="mt-5 flex flex-col">
                  <Link
                    href="/projects"
                    data-mega-item
                    className="group flex items-baseline justify-between border-b border-border/50 py-3 transition-colors hover:border-bronze/50"
                  >
                    <span className="font-display text-base font-semibold text-foreground transition-transform duration-300 group-hover:translate-x-1">
                      All projects
                    </span>
                    <span className="tabular text-[0.68rem] text-muted-foreground">{projects.length}</span>
                  </Link>
                  {projectCategories.map((c) => {
                    const count = projects.filter((p) => p.category === c).length;
                    return (
                      <Link
                        key={c}
                        href="/projects"
                        data-mega-item
                        className="group flex items-baseline justify-between border-b border-border/50 py-3 transition-colors hover:border-bronze/50"
                      >
                        <span className="text-[0.9rem] text-foreground/85 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-foreground">
                          {c}
                        </span>
                        <span className="tabular text-[0.68rem] text-muted-foreground">{count}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Recent project thumbnails */}
              <div className="grid grid-cols-3 gap-4">
                {projects.slice(0, 3).map((p) => (
                  <Link key={p.slug} href={`/projects/${p.slug}`} data-mega-item className="group block">
                    <div className="relative aspect-[3/4] overflow-hidden">
                      <Image
                        src={p.cover}
                        alt={p.name}
                        fill
                        sizes="(max-width: 1024px) 33vw, 200px"
                        className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </div>
                    <p className="mt-2 text-[0.6rem] uppercase tracking-[0.2em] text-bronze">{p.category}</p>
                    <p className="mt-0.5 font-display text-sm font-semibold leading-tight text-foreground">
                      {p.name}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile menu overlay — rendered via portal below to escape the
          transformed <header> which would otherwise trap `fixed` positioning. */}
      {mounted &&
        createPortal(
          <div
            id="mobile-menu"
            aria-hidden={!open}
            className={`fixed inset-0 z-[100] flex flex-col overflow-y-auto bg-ink px-6 py-5 text-background transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
              open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
            }`}
          >
        <div className="flex items-center justify-between">
          <Image
            src="/logo.webp"
            alt="Aadesh & Associates"
            width={2200}
            height={520}
            className="h-9 w-auto [filter:brightness(0)_invert(1)]"
          />
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center"
          >
            <X className="h-6 w-6" strokeWidth={1.25} />
          </button>
        </div>

        <p className="mt-10 text-[0.6rem] uppercase tracking-[0.28em] text-background/45">
          Coimbatore · Est. {studio.founded}
        </p>

        <nav className="mt-6 flex flex-col">
          {links.map((l) => {
            const active = isActive(l.to);
            const hasMega = Boolean(l.mega);
            const expanded = mobileExpanded === l.mega;
            return (
              <div key={l.label} className="border-b border-background/10">
                <div className="flex items-center justify-between">
                  <Link
                    href={l.to}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className="group flex flex-1 items-baseline py-5"
                  >
                    <span
                      className={`font-display text-4xl font-semibold transition-colors duration-300 ${
                        active ? "text-bronze" : "text-background group-hover:text-bronze"
                      }`}
                    >
                      {l.label}
                    </span>
                  </Link>
                  {hasMega && (
                    <button
                      onClick={() => setMobileExpanded(expanded ? null : l.mega!)}
                      aria-label={`Toggle ${l.label} submenu`}
                      aria-expanded={expanded}
                      className="flex h-11 w-11 items-center justify-center text-background/70"
                    >
                      <Plus
                        className={`h-5 w-5 transition-transform duration-300 ${expanded ? "rotate-45" : ""}`}
                        strokeWidth={1.5}
                      />
                    </button>
                  )}
                </div>

                {/* Expandable submenu */}
                {hasMega && (
                  <div
                    className={`overflow-hidden transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      expanded ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pb-5">
                      {l.mega === "services" &&
                        services.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            onClick={() => setOpen(false)}
                            className="flex items-baseline gap-3 py-2.5 text-background/70"
                          >
                            <span className="tabular text-[0.68rem] text-bronze">{s.n}</span>
                            <span className="text-sm">{s.title}</span>
                          </Link>
                        ))}
                      {l.mega === "projects" &&
                        projectCategories.map((c) => (
                          <Link
                            key={c}
                            href="/projects"
                            onClick={() => setOpen(false)}
                            className="block py-2.5 text-sm text-background/70"
                          >
                            {c}
                          </Link>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <ActionButton
          href="/contact"
          onClick={() => setOpen(false)}
          tone="invert"
          className="mt-8"
        >
          Start your project
        </ActionButton>

        <div className="mt-auto space-y-1 pt-8 text-sm text-background/70">
          <a href={`mailto:${studio.email}`} className="block">
            {studio.email}
          </a>
        </div>
          </div>,
          document.body
        )}
    </header>
  );
}
