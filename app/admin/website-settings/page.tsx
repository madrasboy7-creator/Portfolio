import React from "react";
import { getSiteSettings } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { SettingsManager } from "@/components/admin/SettingsManager";

export const dynamic = "force-dynamic";

export default async function AdminWebsiteSettingsPage() {
  await requireAdminOrRedirect();
  const settings = await getSiteSettings();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Central Website Settings &amp; Branding
        </h2>
        <p className="text-xs text-muted">
          Configure branding, hero copy, CTAs, homepage sections, and search engine metadata.
        </p>
      </div>

      <SettingsManager initialSettings={settings} />
    </div>
  );
}
