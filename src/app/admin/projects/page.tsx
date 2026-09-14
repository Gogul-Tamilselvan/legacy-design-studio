import { ProjectsTable } from "./components/ProjectsTable";

export default function AdminProjects() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl font-semibold text-ink">Projects</h2>
        <p className="mt-1 text-sm text-muted-foreground">Create and manage projects shown on the site</p>
      </div>

      <ProjectsTable />
    </div>
  );
}