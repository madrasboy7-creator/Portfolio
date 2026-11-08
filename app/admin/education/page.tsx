import React from "react";
import { getEducation } from "@/lib/db/queries";
import { EducationManager } from "@/components/admin/EducationManager";

export default async function AdminEducationPage() {
  const educationList = await getEducation();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Education & Academic Qualifications
        </h2>
        <p className="text-xs text-muted">
          Manage degree details, undergraduate status, institutions, and computer science coursework.
        </p>
      </div>

      <EducationManager initialEducation={educationList} />
    </div>
  );
}

