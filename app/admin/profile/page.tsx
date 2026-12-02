import React from "react";
import { getProfile } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { ProfileEditor } from "@/components/admin/ProfileEditor";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  await requireAdminOrRedirect();
  const profile = await getProfile();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Profile &amp; Personal Identity
        </h2>
        <p className="text-xs text-muted">
          Manage name, professional titles, biography, contact details, brand statement, and photograph displayed on the public portfolio.
        </p>
      </div>

      <ProfileEditor initialProfile={profile} />
    </div>
  );
}
