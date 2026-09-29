"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { ActionButton } from "@/components/ActionButton";
import { studio } from "@/lib/site-data";
import { createLead } from "@/lib/supabase/leads";

const projectTypes = [
  "Residential",
  "Commercial",
  "Office / Workspace",
  "Turnkey Project",
  "Renovation & Redesign",
  "Custom Interiors",
];

const budgets = ["Under ₹25 L", "₹25 L – ₹60 L", "₹60 L – ₹1.5 Cr", "Above ₹1.5 Cr"];

const steps = [
  { n: "01", label: "You send the brief", body: "Tell us about the space and what you would like it to become." },
  { n: "02", label: "We reply in a day", body: "We respond within one working day to set up a consultation." },
  { n: "03", label: "We meet the space", body: "We visit, measure and listen before proposing any direction." },
];

export function ContactFlow() {
  const [sending, setSending] = useState(false);

  const field =
    "w-full border-0 border-b border-border bg-transparent py-3 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-bronze";

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const type = String(data.get("type") ?? "Residential");
    const location = String(data.get("location") ?? "").trim();
    const size = String(data.get("size") ?? "").trim();
    const budget = String(data.get("budget") ?? "").trim();
    const messageBody = String(data.get("message") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();

    // Compose the full enquiry note stored with the lead + sent via WhatsApp.
    const details = [
      location && `Location: ${location}`,
      size && `Approx. size: ${size}`,
      budget && `Budget: ${budget}`,
      messageBody,
    ]
      .filter(Boolean)
      .join("\n");

    // 1) Persist the lead to Supabase so it appears in the admin panel.
    try {
      await createLead({ name, email, phone, type, message: details || null, website });
      toast.success("Thank you — we've received your enquiry and reply within one working day.");
      form.reset();
    } catch {
      toast.error("Something went wrong saving your enquiry. Please try WhatsApp or call us directly.");
    }

    // 2) Also open WhatsApp as a fast, direct handoff.
    const lines = [
      `New enquiry — Aadesh & Associates`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      `Project type: ${type}`,
      details,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");

    setSending(false);
  };

  return (
    <main className="bg-paper">
      {/* ── Hero band (dark, full-width, centered) ───────────────── */}
      <section className="bg-ink px-6 pb-20 pt-40 text-center text-background md:px-12 md:pb-24 md:pt-48">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">Get in touch</p>
          <SplitLines
            lines={["Let's create something", "extraordinary."]}
            className="mt-6"
            lineClassName="font-display text-4xl font-semibold leading-[1.06] tracking-[-0.01em] text-background md:text-6xl"
          />
          <Reveal delay={0.15} y={16}>
            <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-background/70">
              Tell us about your home, office or commercial space. We reply within one working day — or reach us
              directly on the numbers below.
            </p>
          </Reveal>

          {/* Quick contact chips */}
          <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center justify-center gap-3" items>
            <a
              href={`tel:${studio.phone.replace(/\s/g, "")}`}
              className="group inline-flex items-center gap-2 border border-background/20 px-5 py-3 text-sm text-background transition-colors duration-300 hover:border-bronze hover:text-bronze"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              {studio.phone}
            </a>
            <a
              href={`tel:${studio.phoneAlt.replace(/\s/g, "")}`}
              className="group inline-flex items-center gap-2 border border-background/20 px-5 py-3 text-sm text-background transition-colors duration-300 hover:border-bronze hover:text-bronze"
            >
              <Phone className="h-4 w-4" strokeWidth={1.5} />
              {studio.phoneAlt}
            </a>
            <a
              href={`https://wa.me/${studio.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 border border-background/20 px-5 py-3 text-sm text-background transition-colors duration-300 hover:border-bronze hover:text-bronze"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              WhatsApp
            </a>
          </Reveal>
        </div>
      </section>

      {/* ── How it works (centered 3-step row) ───────────────────── */}
      <section className="border-b border-border px-6 py-20 md:px-12 md:py-24">
        <div className="mx-auto max-w-[1000px] text-center">
          <p className="eyebrow">How it works</p>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {steps.map((s) => (
              <Reveal key={s.n}>
                <div>
                  <p className="tabular font-display text-4xl font-semibold text-bronze">{s.n}</p>
                  <p className="mt-4 font-display text-lg font-semibold text-ink">{s.label}</p>
                  <p className="mx-auto mt-2 max-w-[16rem] text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Form (left) + studio info & map (right) in one row ───── */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-[1300px] items-start gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left: enquiry form */}
          <div>
            <p className="eyebrow">Project enquiry</p>
            <SplitLines
              lines={["Tell us about", "your space."]}
              className="mt-5"
              lineClassName="font-display text-3xl font-semibold leading-[1.1] md:text-5xl"
            />
            <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/80">
              The more you tell us, the sharper our first response. Nothing here is mandatory beyond the essentials.
            </p>

            <Reveal className="mt-12">
              <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
                {/* Anti-spam honeypot (hidden from human users) */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ display: "none", position: "absolute", left: "-9999px" }}
                />
                <label className="block">
                  <span className="eyebrow">Name</span>
                  <input name="name" required placeholder="Your full name" className={field} />
                </label>
                <label className="block">
                  <span className="eyebrow">Phone</span>
                  <input name="phone" required placeholder="+91" className={field} />
                </label>
                <label className="block">
                  <span className="eyebrow">Email</span>
                  <input name="email" type="email" required placeholder="you@email.com" className={field} />
                </label>
                <label className="block">
                  <span className="eyebrow">Project type</span>
                  <select name="type" required className={field}>
                    {projectTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="eyebrow">Location</span>
                  <input name="location" placeholder="City / area" className={field} />
                </label>
                <label className="block">
                  <span className="eyebrow">Approximate size</span>
                  <input name="size" placeholder="e.g. 2,400 sq.ft" className={field} />
                </label>
                <label className="block sm:col-span-2">
                  <span className="eyebrow">Budget range</span>
                  <select name="budget" className={field}>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="eyebrow">Message</span>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell us about the space and what you would like it to become."
                    className={`${field} resize-none`}
                  />
                </label>
                <div className="pt-2 sm:col-span-2">
                  <ActionButton type="submit" disabled={sending}>
                    Book a consultation
                  </ActionButton>
                </div>
              </form>
            </Reveal>
          </div>

          {/* Right: studio info + map */}
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow">Visit the studio</p>
            <p className="mt-5 flex max-w-md items-start gap-3 text-lg leading-relaxed text-foreground/85">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-bronze" strokeWidth={1.5} />
              {studio.address}
            </p>
            <p className="mt-4 text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground">
              Est. {studio.founded} · Coimbatore
            </p>

            <div className="img-edge mt-8 aspect-[4/3] w-full overflow-hidden border border-border grayscale">
              <iframe
                title="Aadesh & Associates studio location on Google Maps"
                src={studio.maps}
                loading="lazy"
                className="h-full w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}