import React from "react";
import { getProjects } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { ProjectsManager } from "@/components/admin/ProjectsManager";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  await requireAdminOrRedirect();
  const projects = await getProjects({ includeAllStatuses: true });

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Projects Management System
        </h2>
        <p className="text-xs text-muted">
          Add, edit, duplicate, publish, unpublish, and rearrange all professional and personal software projects.
        </p>
      </div>

      <ProjectsManager initialProjects={projects} />
    </div>
  );
}
