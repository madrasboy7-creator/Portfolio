import React from "react";
import { getAchievements } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { AchievementsManager } from "@/components/admin/AchievementsManager";

export const dynamic = "force-dynamic";

export default async function AdminAchievementsPage() {
  await requireAdminOrRedirect();
  const achievements = await getAchievements(false, true);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Achievements &amp; Accolades CMS
        </h2>
        <p className="text-xs text-muted">
          Manage martial arts Dan belts, state tournament honors, certificate uploads, and competitive highlights.
        </p>
      </div>

      <AchievementsManager initialAchievements={achievements} />
    </div>
  );
}
