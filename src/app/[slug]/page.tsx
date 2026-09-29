import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchPublishedSeoPage, type SeoPage } from "@/lib/supabase/seo-pages";
import { fetchPublishedProjects } from "@/lib/supabase/projects";
import { RawHead } from "@/components/RawHead";
import DOMPurify from "isomorphic-dompurify";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  let page: SeoPage | null = null;
  try {
    page = await fetchPublishedSeoPage(slug);
  } catch {
    page = null;
  }
  if (!page) return { title: "Page not found", robots: { index: false } };

  const title = page.seo.metaTitle || page.title;
  const description = page.seo.metaDescription;
  return {
    title,
    description,
    keywords: page.seo.metaKeywords || undefined,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image" },
  };
}

export default async function SeoLandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let page: SeoPage | null = null;
  let projects: Awaited<ReturnType<typeof fetchPublishedProjects>> = [];
  try {
    [page, projects] = await Promise.all([fetchPublishedSeoPage(slug), fetchPublishedProjects()]);
  } catch {
    page = null;
  }
  if (!page) notFound();

  const selectedProjects = page.projects
    .map((s) => projects.find((p) => p.slug === s))
    .filter(Boolean) as typeof projects;

  return (
    <main className="bg-paper text-ink">
      {page.seo.customHeadHtml ? <RawHead html={page.seo.customHeadHtml} /> : null}

      {/* Hero */}
      {(page.hero.heading || page.hero.backgroundImage) && (
        <section className="relative flex min-h-[70vh] items-center overflow-hidden px-6 pb-16 pt-40 md:px-12">
          {page.hero.backgroundImage && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.hero.backgroundImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-ink/55" />
            </>
          )}
          <div className="relative mx-auto w-full max-w-[1300px]">
            {page.hero.heading && (
              <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] text-background md:text-6xl">
                {page.hero.heading}
              </h1>
            )}
            {page.hero.subheading && (
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-background/80">{page.hero.subheading}</p>
            )}
          </div>
        </section>
      )}

      {/* Why */}
      {(page.why_section.heading || page.why_section.content) && (
        <SplitSection
          image={page.why_section.image}
          heading={page.why_section.heading}
          content={page.why_section.content}
          reverse={false}
        />
      )}

      {/* About */}
      {(page.about_section.heading || page.about_section.content) && (
        <SplitSection
          image={page.about_section.image}
          heading={page.about_section.heading}
          content={page.about_section.content}
          reverse
        />
      )}

      {/* Content block 1 */}
      {page.content_block1.content && (
        <ContentSection heading={page.content_block1.heading} content={page.content_block1.content} />
      )}

      {/* Projects */}
      {selectedProjects.length > 0 && (
        <section className="border-t border-border px-6 py-20 md:px-12">
          <div className="mx-auto max-w-[1300px]">
            <p className="eyebrow">Selected work</p>
            <div className="mt-8 grid grid-cols-2 gap-4 md:gap-6 lg:grid-cols-4">
              {selectedProjects.map((p) => (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="group relative block overflow-hidden">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.cover} alt={p.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/90 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-4">
                      <p className="text-[0.58rem] uppercase tracking-[0.2em] text-white/90 [text-shadow:0_1px_8px_rgb(0_0_0_/_0.7)]">{p.category}</p>
                      <h3 className="mt-1 break-words font-display text-sm font-semibold text-white [text-shadow:0_1px_10px_rgb(0_0_0_/_0.6)]">{p.name}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Content block 2 */}
      {page.content_block2.content && <ContentSection content={page.content_block2.content} />}

      {/* Testimonials */}
      {page.testimonials.enabled && page.testimonials.items.length > 0 && (
        <section className="border-t border-border bg-sand px-6 py-20 md:px-12">
          <div className="mx-auto max-w-[1300px]">
            <p className="eyebrow">Testimonials</p>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {page.testimonials.items.map((t, i) => (
                <figure key={i} className="rounded-lg border border-border bg-paper p-6">
                  <div className="text-bronze">{"★".repeat(Math.max(0, Math.min(5, t.rating)))}</div>
                  <blockquote className="mt-3 text-sm leading-relaxed text-foreground/85">{t.content}</blockquote>
                  <figcaption className="mt-4 text-xs">
                    <span className="font-semibold text-ink">{t.name}</span>
                    {t.designation && <span className="text-muted-foreground"> · {t.designation}</span>}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      {page.faq.enabled && page.faq.items.length > 0 && (
        <section className="border-t border-border px-6 py-20 md:px-12">
          <div className="mx-auto max-w-[900px]">
            <p className="eyebrow">FAQ</p>
            <div className="mt-8 divide-y divide-border border-y border-border">
              {page.faq.items.map((q, i) => (
                <details key={i} className="group py-5">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-lg font-semibold text-ink">
                    {q.question}
                    <span className="text-bronze transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{q.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

function SplitSection({
  image,
  heading,
  content,
  reverse,
}: {
  image: string;
  heading: string;
  content: string;
  reverse: boolean;
}) {
  return (
    <section className="border-t border-border px-6 py-20 md:px-12">
      <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {image && (
          <div className={`overflow-hidden ${reverse ? "lg:order-2" : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt={heading} className="img-edge aspect-[4/3] w-full object-cover" />
          </div>
        )}
        <div className={reverse ? "lg:order-1" : ""}>
          {heading && <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">{heading}</h2>}
          {content && (
            <div
              className="prose-editorial mt-5 space-y-4 text-base leading-[1.85] text-muted-foreground"
              dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }}
            />
          )}
        </div>
      </div>
    </section>
  );
}

function ContentSection({ heading, content }: { heading?: string | undefined; content: string }) {
  return (
    <section className="border-t border-border px-6 py-20 md:px-12">
      <div className="mx-auto max-w-[1300px]">
        {heading && <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">{heading}</h2>}
        <div
          className="prose-editorial mt-5 space-y-4 text-base leading-[1.85] text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(content) }}
        />
      </div>
    </section>
  );
}
