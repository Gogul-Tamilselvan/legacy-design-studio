import { SEOForm } from "./components/SEOForm";

export default function AdminSEO() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">SEO Manager</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage meta titles, descriptions, and Open Graph tags for all pages
        </p>
      </div>

      <SEOForm />
    </div>
  );
}