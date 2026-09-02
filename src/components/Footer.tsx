import { Link } from "@tanstack/react-router";
import { studio } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-ink px-6 py-20 text-background/70 md:px-12">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-display text-4xl font-light text-background">Aadesh Interiors</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              A family design practice in Chennai — {new Date().getFullYear() - studio.founded} years of building
              interiors that are meant to last.
            </p>
          </div>
          <div className="space-y-3 text-sm">
            <p className="eyebrow">Studio</p>
            <Link to="/about" className="block link-underline w-fit">
              About
            </Link>
            <Link to="/services" className="block link-underline w-fit">
              Services
            </Link>
            <Link to="/projects" className="block link-underline w-fit">
              Projects
            </Link>
            <Link to="/contact" className="block link-underline w-fit">
              Contact
            </Link>
          </div>
          <div className="space-y-3 text-sm">
            <p className="eyebrow">Reach us</p>
            <a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="block link-underline w-fit">
              {studio.phone}
            </a>
            <a href={`mailto:${studio.email}`} className="block link-underline w-fit">
              {studio.email}
            </a>
            <a href={studio.instagram} target="_blank" rel="noreferrer" className="block link-underline w-fit">
              Instagram
            </a>
            <a
              href={`https://wa.me/${studio.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="block link-underline w-fit"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-background/15 pt-6 text-xs md:flex-row md:items-center md:justify-between">
          <p>{studio.address}</p>
          <p>
            © {new Date().getFullYear()} Aadesh Interiors. Design & Spaces.
          </p>
        </div>
      </div>
    </footer>
  );
}
