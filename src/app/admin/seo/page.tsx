import { SeoPagesList } from "./components/SeoPagesList";

export default function AdminSEO() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">SEO Pages</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Create custom landing pages with SEO meta, hero, content, projects, testimonials and FAQ
        </p>
      </div>

      <SeoPagesList />
    </div>
  );
}
