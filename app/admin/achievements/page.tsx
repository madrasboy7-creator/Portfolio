import React from "react";
import { getAchievements } from "@/lib/db/queries";
import { AchievementsManager } from "@/components/admin/AchievementsManager";

export default async function AdminAchievementsPage() {
  const achievements = await getAchievements();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Achievements & Accolades CMS
        </h2>
        <p className="text-xs text-muted">
          Manage martial arts Dan belts, state tournament honors, certificate uploads, and competitive highlights.
        </p>
      </div>

      <AchievementsManager initialAchievements={achievements} />
    </div>
  );
}

