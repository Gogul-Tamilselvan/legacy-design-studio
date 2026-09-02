import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { studio } from "@/lib/site-data";

const links = [
  { label: "Work", to: "/projects" },
  { label: "Studio", to: "/", hash: "about" },
  { label: "Services", to: "/", hash: "services" },
  { label: "Process", to: "/", hash: "process" },
  { label: "Contact", to: "/", hash: "contact" },
];

export function Nav() {
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const overHero = pathname === "/" && atTop;
  const scrolled = !overHero;

  useEffect(() => {
    const onScroll = () => setAtTop(window.scrollY <= 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        scrolled ? "bg-background/85 backdrop-blur-xl py-4 border-b border-border" : "py-7"
      }`}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 md:px-12">
        <Link to="/" className="group flex items-baseline gap-2">
          <span
            className={`font-display text-2xl leading-none tracking-tight transition-colors duration-500 ${
              scrolled ? "text-foreground" : "text-background mix-blend-difference"
            }`}
          >
            Aadesh
          </span>
          <span className="eyebrow hidden sm:inline">Interiors</span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) =>
            l.hash ? (
              <a
                key={l.label}
                href={`/#${l.hash}`}
                className={`link-underline text-xs uppercase tracking-[0.22em] transition-colors duration-500 ${
                  scrolled ? "text-foreground" : "text-background mix-blend-difference"
                }`}
              >
                {l.label}
              </a>
            ) : (
              <Link
                key={l.label}
                to={l.to}
                className={`link-underline text-xs uppercase tracking-[0.22em] transition-colors duration-500 ${
                  scrolled ? "text-foreground" : "text-background mix-blend-difference"
                }`}
              >
                {l.label}
              </Link>
            ),
          )}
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
          className={`md:hidden ${scrolled ? "text-foreground" : "text-background mix-blend-difference"}`}
        >
          <Menu className="h-6 w-6" strokeWidth={1.25} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-ink px-6 py-7 text-background md:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl">Aadesh</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="h-6 w-6" strokeWidth={1.25} />
            </button>
          </div>
          <nav className="mt-16 flex flex-col gap-7">
            {links.map((l) =>
              l.hash ? (
                <a
                  key={l.label}
                  href={`/#${l.hash}`}
                  onClick={() => setOpen(false)}
                  className="font-display text-4xl font-light"
                >
                  {l.label}
                </a>
              ) : (
                <Link key={l.label} to={l.to} onClick={() => setOpen(false)} className="font-display text-4xl font-light">
                  {l.label}
                </Link>
              ),
            )}
          </nav>
          <div className="mt-auto space-y-1 text-sm text-background/70">
            <p>{studio.phone}</p>
            <p>{studio.email}</p>
          </div>
        </div>
      )}
    </header>
  );
}
