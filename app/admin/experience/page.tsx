import React from "react";
import { getExperiences } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { ExperienceManager } from "@/components/admin/ExperienceManager";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  await requireAdminOrRedirect();
  const experiences = await getExperiences(true);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Experience &amp; Timeline CMS
        </h2>
        <p className="text-xs text-muted">
          Manage professional internships, collegiate leadership, positions, and core responsibilities.
        </p>
      </div>

      <ExperienceManager initialExperiences={experiences} />
    </div>
  );
}
