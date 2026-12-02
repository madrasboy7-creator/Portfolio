import React from "react";
import { getResumes } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { ResumeManager } from "@/components/admin/ResumeManager";

export const dynamic = "force-dynamic";

export default async function AdminResumePage() {
  await requireAdminOrRedirect();
  const resumes = await getResumes();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Resume Versioning &amp; Publishing
        </h2>
        <p className="text-xs text-muted">
          Upload PDF resumes to Supabase Storage, maintain version archives, and select the single active resume downloaded on the public site.
        </p>
      </div>

      <ResumeManager initialResumes={resumes} />
    </div>
  );
}
