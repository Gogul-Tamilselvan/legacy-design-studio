"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { studio } from "@/lib/site-data";

const studioLinks = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const experience = year - studio.founded;

  const contacts = [
    { label: "Call", value: studio.phone, href: `tel:${studio.phone.replace(/\s/g, "")}` },
    { label: "Call", value: studio.phoneAlt, href: `tel:${studio.phoneAlt.replace(/\s/g, "")}` },
    { label: "WhatsApp", value: "Message us", href: `https://wa.me/${studio.whatsapp}`, external: true },
  ];

  return (
    <footer className="relative overflow-hidden bg-ink text-background">
      {/* CTA band */}
      <div className="border-b border-background/12 px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto flex max-w-[1300px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Start a project</p>
            <Link href="/contact" className="group mt-5 block">
              <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-[-0.01em] md:text-6xl">
                Let&apos;s design a space
                <br />
                <span className="text-background/60 transition-colors duration-500 group-hover:text-bronze">
                  worth living in.
                </span>
              </h2>
            </Link>
          </div>
          <Link
            href="/contact"
            className="group flex items-center gap-4 text-[0.72rem] uppercase tracking-[0.24em] text-background/80"
          >
            Book a consultation
            <span className="flex h-12 w-12 items-center justify-center rounded-md bg-background text-foreground transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
            </span>
          </Link>
        </div>
      </div>

      {/* Main grid */}
      <div className="mx-auto max-w-[1300px] px-6 py-16 md:px-12 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1.2fr]">
          {/* Brand */}
          <div>
            <Image
              src="/logo.webp"
              alt="Aadesh & Associates"
              width={2200}
              height={520}
              className="h-12 w-auto md:h-14"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-background/65">
              A family design practice in Coimbatore — {experience} years of building interiors that are meant to last.
            </p>
            <p className="mt-6 text-[0.65rem] uppercase tracking-[0.22em] text-background/40">
              Since {studio.founded}
            </p>
          </div>

          {/* Navigate */}
          <div>
            <p className="eyebrow">Navigate</p>
            <ul className="mt-5 space-y-3">
              {studioLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="group inline-flex items-center gap-2 text-sm text-background/75 transition-colors duration-500 hover:text-background"
                  >
                    <span className="h-px w-0 bg-bronze transition-all duration-500 group-hover:w-4" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="eyebrow">Get in touch</p>
            <ul className="mt-5 space-y-4">
              {contacts.map((c) => (
                <li key={c.value} className="flex flex-col">
                  <span className="text-[0.6rem] uppercase tracking-[0.22em] text-background/40">{c.label}</span>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="mt-1 w-fit text-sm text-background/80 transition-colors duration-500 hover:text-bronze"
                  >
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Address */}
        <p className="mt-14 max-w-md text-sm leading-relaxed text-background/55">{studio.address}</p>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-background/12 px-6 py-6 md:px-12">
        <div className="mx-auto flex max-w-[1300px] flex-col-reverse items-start gap-4 text-[0.7rem] uppercase tracking-[0.18em] text-background/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {studio.name}. Design &amp; Spaces.{" "}
            <a
              href="https://www.gogultamilselvan.in/"
              target="_blank"
              rel="noopener"
              className="transition-colors duration-500 hover:text-bronze"
            >
              Built by Gogul Tamilselvan
            </a>
          </p>
          <div className="flex items-center gap-6">
            <span className="hidden sm:inline">Coimbatore, India</span>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="group -my-2 inline-flex min-h-11 items-center gap-2 py-2 text-background/70 transition-colors duration-500 hover:text-bronze"
              aria-label="Back to top"
            >
              Back to top
              <span className="flex h-9 w-9 items-center justify-center rounded-md border border-background/20 transition-all duration-500 group-hover:-translate-y-0.5 group-hover:border-bronze">
                <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.5} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
