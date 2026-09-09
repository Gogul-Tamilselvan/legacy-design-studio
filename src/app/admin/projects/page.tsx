import { ProjectsTable } from "./components/ProjectsTable";

export default function AdminProjects() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-3xl font-semibold text-ink">Projects</h2>
          <p className="mt-1 text-sm text-muted-foreground">Manage project cards and metadata</p>
        </div>
        <button className="rounded-md bg-bronze px-4 py-2.5 text-sm font-medium text-background transition-colors hover:bg-ink">
          Add New Project
        </button>
      </div>

      <ProjectsTable />
    </div>
  );
}