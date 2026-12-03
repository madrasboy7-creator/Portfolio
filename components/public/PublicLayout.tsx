import React from "react";
import { Navbar } from "@/components/public/Navbar";
import { Footer } from "@/components/public/Footer";
import { DevDomainSwitcher } from "@/components/public/DevDomainSwitcher";
import { PageTransition } from "@/components/public/PageTransition";
import { IntroCurtain } from "@/components/public/IntroCurtain";
import { getSocialLinks, getSiteSettings, getProfile } from "@/lib/db/queries";

export async function PublicLayout({ children }: { children: React.ReactNode }) {
  const [socialLinks, brandingSettings, profile] = await Promise.all([
    getSocialLinks(),
    getSiteSettings("branding"),
    getProfile(),
  ]);

  return (
    <div className="flex flex-col min-h-screen">
      <IntroCurtain
        brandName={profile.full_name}
        tagline={profile.brand_statement}
      />
      <Navbar />
      <main className="flex-1 pt-24 sm:pt-28 pb-16">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer
        socialLinks={socialLinks}
        tagline={profile.brand_statement}
        brandStatement={brandingSettings?.footer_credit || profile.short_intro}
      />
      <DevDomainSwitcher />
    </div>
  );
}

