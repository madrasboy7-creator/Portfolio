import React from "react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { SkillsSection } from "@/components/public/SkillsSection";
import { getSkills, getSkillCategories } from "@/lib/db/queries";

export const dynamic = "force-dynamic";

export default async function SkillsPage() {
  const [skills, categories] = await Promise.all([
    getSkills(),
    getSkillCategories(),
  ]);

  return (
    <PublicLayout>
      <SkillsSection skills={skills} categories={categories} headingAs="h1" />
    </PublicLayout>
  );
}
