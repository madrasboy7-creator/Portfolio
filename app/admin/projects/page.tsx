import React from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { Project } from "@/lib/db/types";
import { DEFAULT_PROJECTS } from "@/lib/db/queries";
import { ProjectsManager } from "@/components/admin/ProjectsManager";

export default async function AdminProjectsPage() {
  let projects: Project[] = DEFAULT_PROJECTS;

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("display_order", { ascending: true });

      if (!error && data && data.length > 0) {
        projects = data as Project[];
      }
    } catch {
      projects = DEFAULT_PROJECTS;
    }
  }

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

