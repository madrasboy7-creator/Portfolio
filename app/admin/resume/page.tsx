import React from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { Resume } from "@/lib/db/types";
import { DEFAULT_RESUME } from "@/lib/db/queries";
import { ResumeManager } from "@/components/admin/ResumeManager";

export default async function AdminResumePage() {
  let resumes: Resume[] = [DEFAULT_RESUME];

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("resumes")
        .select("*")
        .order("created_at", { ascending: false });

      if (data && data.length > 0) {
        resumes = data as Resume[];
      }
    } catch {
      resumes = [DEFAULT_RESUME];
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Resume Versioning & Publishing
        </h2>
        <p className="text-xs text-muted">
          Upload PDF resumes to Supabase Storage, maintain version archives, and select the single active resume downloaded on the public site.
        </p>
      </div>

      <ResumeManager initialResumes={resumes} />
    </div>
  );
}

