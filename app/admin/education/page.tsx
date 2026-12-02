import React from "react";
import { getEducation } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { EducationManager } from "@/components/admin/EducationManager";

export const dynamic = "force-dynamic";

export default async function AdminEducationPage() {
  await requireAdminOrRedirect();
  const educationList = await getEducation(true);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Education &amp; Academic Qualifications
        </h2>
        <p className="text-xs text-muted">
          Manage degree details, undergraduate status, institutions, and computer science coursework.
        </p>
      </div>

      <EducationManager initialEducation={educationList} />
    </div>
  );
}
