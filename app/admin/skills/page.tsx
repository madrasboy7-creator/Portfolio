import React from "react";
import { getSkills, getSkillCategories } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { SkillsManager } from "@/components/admin/SkillsManager";

export const dynamic = "force-dynamic";

export default async function AdminSkillsPage() {
  await requireAdminOrRedirect();
  const [skills, categories] = await Promise.all([
    getSkills(false, true),
    getSkillCategories(),
  ]);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Technical Skills &amp; Categories CMS
        </h2>
        <p className="text-xs text-muted">
          Manage categories, engineering competencies, icons, and optional proficiency percentages.
        </p>
      </div>

      <SkillsManager initialSkills={skills} initialCategories={categories} />
    </div>
  );
}
