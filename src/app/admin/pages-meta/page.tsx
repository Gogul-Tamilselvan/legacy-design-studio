import { PagesMetaForm } from "./components/PagesMetaForm";

export default function AdminPagesMeta() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Pages Meta Manager</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Edit titles, descriptions, and metadata for main pages
        </p>
      </div>

      <PagesMetaForm />
    </div>
  );
}