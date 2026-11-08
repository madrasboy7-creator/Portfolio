import React from "react";
import { getSkills, getSkillCategories } from "@/lib/db/queries";
import { SkillsManager } from "@/components/admin/SkillsManager";

export default async function AdminSkillsPage() {
  const [skills, categories] = await Promise.all([
    getSkills(),
    getSkillCategories(),
  ]);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Technical Skills & Categories CMS
        </h2>
        <p className="text-xs text-muted">
          Manage engineering proficiencies across frontend, backend, languages, database, and design.
        </p>
      </div>

      <SkillsManager initialSkills={skills} categories={categories} />
    </div>
  );
}

