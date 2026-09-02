import { useState } from "react";
import { toast } from "sonner";
import { SplitLines } from "@/components/SplitLines";
import { Reveal } from "@/components/Reveal";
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

const field =
  "w-full border-0 border-b border-border bg-transparent py-3 text-sm outline-none transition-colors duration-300 placeholder:text-muted-foreground focus:border-bronze";

export function Contact() {
  const [sending, setSending] = useState(false);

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

  return (
    <section id="contact" className="bg-ink px-6 py-28 text-background md:px-12 md:py-40">
      <div className="mx-auto max-w-[1600px]">
        <div className="max-w-4xl">
          <p className="eyebrow">Start your project</p>
          <SplitLines
            lines={["Let's create", "something extraordinary."]}
            className="mt-6"
            lineClassName="font-display text-4xl font-light leading-[1.05] text-background md:text-7xl"
          />
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <form onSubmit={onSubmit} className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow">Name</span>
                <input name="name" required placeholder="Your full name" className={`${field} text-background`} />
              </label>
              <label className="block">
                <span className="eyebrow">Phone</span>
                <input name="phone" required placeholder="+91" className={`${field} text-background`} />
              </label>
              <label className="block">
                <span className="eyebrow">Email</span>
                <input name="email" type="email" required placeholder="you@email.com" className={`${field} text-background`} />
              </label>
              <label className="block">
                <span className="eyebrow">Project type</span>
                <select name="type" required className={`${field} text-background [&>option]:text-foreground`}>
                  {projectTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="eyebrow">Location</span>
                <input name="location" placeholder="City / area" className={`${field} text-background`} />
              </label>
              <label className="block">
                <span className="eyebrow">Approximate size</span>
                <input name="size" placeholder="e.g. 2,400 sq.ft" className={`${field} text-background`} />
              </label>
              <label className="block sm:col-span-2">
                <span className="eyebrow">Budget range</span>
                <select name="budget" className={`${field} text-background [&>option]:text-foreground`}>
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
                  className={`${field} resize-none text-background`}
                />
              </label>
              <button
                type="submit"
                disabled={sending}
                className="sm:col-span-2 mt-2 w-full bg-background px-8 py-5 text-[0.7rem] uppercase tracking-[0.24em] text-foreground transition-colors duration-500 hover:bg-bronze hover:text-background disabled:opacity-60 sm:w-auto sm:justify-self-start sm:px-14"
              >
                Book a consultation
              </button>
            </form>
          </Reveal>

          <Reveal className="space-y-10" items>
            <div>
              <p className="eyebrow">Studio</p>
              <p className="mt-3 text-sm leading-relaxed text-background/70">{studio.address}</p>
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
            <div className="aspect-[4/3] w-full overflow-hidden border border-background/20 grayscale">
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
