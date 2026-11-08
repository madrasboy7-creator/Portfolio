import React from "react";
import { getProfile } from "@/lib/db/queries";
import { ProfileEditor } from "@/components/admin/ProfileEditor";

export default async function AdminProfilePage() {
  const profile = await getProfile();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Profile & Personal Identity
        </h2>
        <p className="text-xs text-muted">
          Manage name, professional titles, biography, brand statement, and photograph displayed on the public portfolio.
        </p>
      </div>

      <ProfileEditor initialProfile={profile} />
    </div>
  );
}

