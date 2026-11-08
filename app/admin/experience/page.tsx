import React from "react";
import { getExperiences } from "@/lib/db/queries";
import { ExperienceManager } from "@/components/admin/ExperienceManager";

export default async function AdminExperiencePage() {
  const experiences = await getExperiences();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Experience & Timeline CMS
        </h2>
        <p className="text-xs text-muted">
          Manage professional internships, collegiate leadership, positions, and core responsibilities.
        </p>
      </div>

      <ExperienceManager initialExperiences={experiences} />
    </div>
  );
}

