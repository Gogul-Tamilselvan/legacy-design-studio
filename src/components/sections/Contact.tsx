"use client";

import { useState } from "react";
import { toast } from "sonner";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
import { ActionButton } from "@/components/ActionButton";
import { studio } from "@/lib/site-data";

const projectTypes = [
  "Luxury Residential",
  "Villa",
  "Apartment",
  "Commercial / Office",
  "Hospitality",
  "Custom Interiors",
];

const budgets = ["Under ₹25 L", "₹25 L – ₹60 L", "₹60 L – ₹1.5 Cr", "Above ₹1.5 Cr"];

type Tone = "dark" | "light";

export function Contact({ tone = "dark", fullHeight = false }: { tone?: Tone; fullHeight?: boolean }) {
  const [sending, setSending] = useState(false);
  const light = tone === "light";

  const field = `w-full border-0 border-b bg-transparent py-3 text-sm outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-bronze ${
    light ? "border-border text-foreground" : "border-background/25 text-background"
  }`;

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const data = new FormData(e.currentTarget);
    const lines = [
      `New enquiry — Aadesh & Associates`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email")}`,
      `Project type: ${data.get("type")}`,
      `Location: ${data.get("location")}`,
      `Approx. size: ${data.get("size")}`,
      `Budget: ${data.get("budget")}`,
      ``,
      `${data.get("message")}`,
    ].join("\n");

    window.open(`https://wa.me/${studio.whatsapp}?text=${encodeURIComponent(lines)}`, "_blank", "noopener");
    toast.success("Thank you — your enquiry is ready to send. We reply within one working day.");
    setSending(false);
    e.currentTarget.reset();
  };

  const optionText = light ? "" : "[&>option]:text-foreground";

  const divider = light ? "border-border" : "border-background/15";
  const subtle = light ? "text-muted-foreground" : "text-background/70";

  return (
    <section
      id="contact"
      className={`px-6 md:px-12 ${
        fullHeight ? "flex min-h-screen items-center py-24 md:py-28" : "py-28 md:py-40"
      } ${light ? "bg-background text-foreground" : "bg-ink text-background"}`}
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* One row, two columns: left = intro + contact + map, right = form.
            Columns are aligned to the top and separated by a hairline rule. */}
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-2 lg:gap-x-24">
          {/* ── Left column ─────────────────────────────────────────────── */}
          <Reveal className={fullHeight ? "space-y-8" : "space-y-12"} items>
            <div className={`flex items-baseline gap-4 border-b pb-6 ${divider}`}>
              <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">05</span>
              <p className="eyebrow">Start your project</p>
            </div>

            <SplitLines
              lines={["Let's create", "something extraordinary."]}
              lineClassName={`font-display font-semibold leading-[1.05] tracking-[-0.01em] ${
                fullHeight ? "text-3xl md:text-4xl" : "text-4xl md:text-6xl"
              } ${light ? "" : "text-background"}`}
            />

            <p className={`max-w-md text-sm leading-relaxed ${subtle}`}>
              Tell us about the space and what you would like it to become. We reply within one working day.
            </p>

            {/* Studio address + direct links */}
            <div className={`grid gap-8 border-t pt-8 sm:grid-cols-2 ${divider}`}>
              <div>
                <p className="eyebrow">Studio</p>
                <p className={`mt-3 text-sm leading-relaxed ${subtle}`}>{studio.address}</p>
              </div>
              <div className="space-y-2">
                <p className="eyebrow">Direct</p>
                <a href={`tel:${studio.phone.replace(/\s/g, "")}`} className="block link-underline w-fit text-sm">
                  {studio.phone}
                </a>
                <a href={`mailto:${studio.email}`} className="block link-underline w-fit text-sm">
                  {studio.email}
                </a>
                <a
                  href={`https://wa.me/${studio.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block link-underline w-fit text-sm"
                >
                  WhatsApp
                </a>
                <a href={studio.instagram} target="_blank" rel="noreferrer" className="block link-underline w-fit text-sm">
                  Instagram
                </a>
              </div>
            </div>

            {/* Map */}
            <div
              className={`w-full overflow-hidden border grayscale ${
                fullHeight ? "aspect-[16/9]" : "aspect-[16/8]"
              } ${light ? "border-border" : "border-background/20"}`}
            >
              <iframe
                title="Aadesh & Associates studio location on Google Maps"
                src={studio.maps}
                loading="lazy"
                className="h-full w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* ── Right column: form (sticky on scroll) ───────────────────── */}
          <Reveal className={`lg:sticky lg:top-28 lg:self-start lg:border-l lg:pl-16 ${divider}`}>
            <p className={`hidden text-[0.7rem] uppercase tracking-[0.24em] lg:block ${subtle}`}>
              Enquiry — replies within one working day
            </p>
            <form onSubmit={onSubmit} className={`mt-8 grid sm:grid-cols-2 ${fullHeight ? "gap-5" : "gap-7"}`}>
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
                <select name="type" required className={`${field} ${optionText}`}>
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
                <select name="budget" className={`${field} ${optionText}`}>
                  {budgets.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>
              <label className="block sm:col-span-2">
                <span className="eyebrow">Message</span>
                <textarea
                  name="message"
                  rows={4}
                  placeholder="Tell us about the space and what you would like it to become."
                  className={`${field} resize-none`}
                />
              </label>
              <ActionButton
                type="submit"
                tone={light ? "solid" : "invert"}
                disabled={sending}
                className="mt-2 sm:col-span-2 sm:justify-self-start"
              >
                Book a consultation
              </ActionButton>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
