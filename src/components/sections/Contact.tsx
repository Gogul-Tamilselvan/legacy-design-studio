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
      `New enquiry — Aadesh Interiors`,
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

  return (
    <section
      id="contact"
      className={`px-6 md:px-12 ${
        fullHeight
          ? "flex min-h-screen items-center py-24 md:py-28"
          : "py-28 md:py-40"
      } ${light ? "bg-background text-foreground" : "bg-ink text-background"}`}
    >
      <div className="mx-auto w-full max-w-[1300px]">
        {/* Header */}
        <div
          className={`flex items-end justify-between gap-6 border-b pb-8 ${
            light ? "border-border" : "border-background/15"
          }`}
        >
          <div className="flex items-baseline gap-4">
            <span className="text-[0.7rem] font-semibold tracking-[0.24em] text-bronze">05</span>
            <p className="eyebrow">Start your project</p>
          </div>
          <p
            className={`hidden text-[0.7rem] uppercase tracking-[0.24em] sm:block ${
              light ? "text-muted-foreground" : "text-background/50"
            }`}
          >
            Replies within one working day
          </p>
        </div>

        <div className={`max-w-4xl ${fullHeight ? "mt-8" : "mt-12"}`}>
          <SplitLines
            lines={["Let's create", "something extraordinary."]}
            lineClassName={`font-display font-semibold leading-[1.05] tracking-[-0.01em] ${
              fullHeight ? "text-3xl md:text-5xl" : "text-4xl md:text-7xl"
            } ${light ? "" : "text-background"}`}
          />
        </div>

        <div
          className={`grid lg:grid-cols-[1.2fr_0.8fr] ${
            fullHeight ? "mt-10 gap-10" : "mt-20 gap-16"
          }`}
        >
          <Reveal>
            <form onSubmit={onSubmit} className={`grid sm:grid-cols-2 ${fullHeight ? "gap-5" : "gap-8"}`}>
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

          <Reveal className={fullHeight ? "space-y-6" : "space-y-10"} items>
            <div>
              <p className="eyebrow">Studio</p>
              <p className={`mt-3 text-sm leading-relaxed ${light ? "text-muted-foreground" : "text-background/70"}`}>
                {studio.address}
              </p>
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
            <div
              className={`w-full overflow-hidden border grayscale ${
                fullHeight ? "aspect-[16/9]" : "aspect-[4/3]"
              } ${light ? "border-border" : "border-background/20"}`}
            >
              <iframe
                title="Aadesh Interiors studio location on Google Maps"
                src={studio.maps}
                loading="lazy"
                className="h-full w-full"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
