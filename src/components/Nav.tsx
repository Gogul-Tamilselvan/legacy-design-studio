"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { studio } from "@/lib/site-data";

const links = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
];

export function Nav() {
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const overHero = pathname === "/" && atTop;
  const scrolled = !overHero;

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY <= 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // While the menu is open: lock body scroll and allow Escape to close.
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-background/85 backdrop-blur-xl py-4 border-b border-border" : "py-7"
      }`}
    >
      <div className="mx-auto flex max-w-[1300px] items-center justify-between px-6 md:px-12">
        <Link href="/" className="group flex items-center" aria-label="Aadesh Interiors — home">
          <Image
            src="/logo.webp"
            alt="Aadesh Interiors"
            width={2200}
            height={520}
            priority
            className={`h-9 w-auto transition-[filter] duration-500 md:h-11 ${
              scrolled ? "[filter:invert(1)]" : ""
            }`}
          />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.to}
              className={`link-underline text-xs uppercase tracking-[0.22em] transition-colors duration-500 ${
                scrolled ? "text-foreground" : "text-background mix-blend-difference"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${studio.phone.replace(/\s/g, "")}`}
            className="border border-bronze px-5 py-2.5 text-[0.68rem] uppercase tracking-[0.22em] text-bronze transition-colors duration-500 hover:bg-bronze hover:text-background"
          >
            {studio.phone}
          </a>
        </nav>

        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          className={`-mr-2 flex h-11 w-11 items-center justify-center md:hidden ${
            scrolled ? "text-foreground" : "text-background mix-blend-difference"
          }`}
        >
          <Menu className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      {/* Mobile menu overlay */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] flex flex-col bg-ink px-6 py-7 text-background transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
        }`}
      >
        <div className="flex items-center justify-between">
          <Image
            src="/logo.webp"
            alt="Aadesh Interiors"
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

        <nav className="mt-16 flex flex-col gap-7">
          {links.map((l) => (
            <Link
              key={l.label}
              href={l.to}
              onClick={() => setOpen(false)}
              className={`font-display text-4xl font-semibold transition-colors duration-300 ${
                pathname === l.to ? "text-bronze" : "hover:text-bronze"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-1 text-sm text-background/70">
          <a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="block">
            {studio.phone}
          </a>
          <a href={`mailto:${studio.email}`} className="block">
            {studio.email}
          </a>
        </div>
      </div>
    </header>
  );
}
