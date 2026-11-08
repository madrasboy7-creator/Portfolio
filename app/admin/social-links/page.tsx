import React from "react";
import { getSocialLinks } from "@/lib/db/queries";
import { SocialLinksManager } from "@/components/admin/SocialLinksManager";

export default async function AdminSocialLinksPage() {
  const socialLinks = await getSocialLinks();

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Social Links & Connect Directory
        </h2>
        <p className="text-xs text-muted">
          Manage social media destinations and communication channels linked across the public header, footer, and contact page.
        </p>
      </div>

      <SocialLinksManager initialLinks={socialLinks} />
    </div>
  );
}

