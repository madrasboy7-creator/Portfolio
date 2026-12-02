import React from "react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { ProjectsExplorer } from "@/components/public/ProjectsExplorer";
import { getProjects } from "@/lib/db/queries";
import { Layers } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-500 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>Complete Portfolio</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            Featured Projects & Systems
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Exploration of my professional platforms and personal software initiatives. Each project reflects disciplined architecture, modern frameworks, and user-first engineering.
          </p>
        </div>

        {/* Interactive Explorer with Client Search & Category Filtering */}
        <ProjectsExplorer initialProjects={projects} />
      </div>
    </PublicLayout>
  );
}

