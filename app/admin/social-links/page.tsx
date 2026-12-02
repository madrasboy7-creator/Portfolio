import React from "react";
import { getSocialLinks } from "@/lib/db/queries";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { SocialLinksManager } from "@/components/admin/SocialLinksManager";

export const dynamic = "force-dynamic";

export default async function AdminSocialLinksPage() {
  await requireAdminOrRedirect();
  const socialLinks = await getSocialLinks(true);

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Social Links &amp; Connect Directory
        </h2>
        <p className="text-xs text-muted">
          Manage social media destinations and communication channels linked across the public header, footer, and contact page.
        </p>
      </div>

      <SocialLinksManager initialLinks={socialLinks} />
    </div>
  );
}
