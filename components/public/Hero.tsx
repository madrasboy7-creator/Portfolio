import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Profile, SocialLink } from "@/lib/db/types";
import {
  ArrowDown,
  Download,
  Mail,
  MapPin,
  ShieldCheck,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Sparkles,
} from "lucide-react";

interface HeroProps {
  profile: Profile;
  heroSettings?: Record<string, any>;
  socialLinks?: SocialLink[];
}

export function Hero({ profile, heroSettings, socialLinks = [] }: HeroProps) {
  const title = heroSettings?.title || profile.full_name;
  const subtitle = heroSettings?.subtitle || profile.bio;
  const ctaProjects = heroSettings?.cta_projects_label || "View Projects";
  const ctaResume = heroSettings?.cta_resume_label || "Download Resume";
  const ctaContact = heroSettings?.cta_contact_label || "Get in Touch";

  const getSocialIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes("github")) return <Github className="w-4 h-4" />;
    if (p.includes("linkedin")) return <Linkedin className="w-4 h-4" />;
    if (p.includes("instagram")) return <Instagram className="w-4 h-4" />;
    if (p.includes("facebook")) return <Facebook className="w-4 h-4" />;
    return <Mail className="w-4 h-4" />;
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-20 sm:pb-28">
      {/* Decorative gradient glow backgrounds */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-sky-500/10 via-cyan-500/10 to-emerald-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Column: Text & Content */}
          <div className="flex-1 text-center lg:text-left space-y-6">
            {/* Status & Philosophy Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span>{profile.hero_badge || "Available for Opportunities"}</span>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/40 border border-slate-700/40 text-xs font-mono text-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                <span>{profile.brand_statement || "Discipline Beyond Code"}</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-foreground">
                Hi, I'm <span className="bg-gradient-to-r from-sky-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">{title}</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-foreground/85 font-mono">
                {profile.title}
              </p>
            </div>

            {/* Short Intro */}
            <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
              {profile.short_intro || subtitle}
            </p>

            {/* Location & Contact Meta */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-muted pt-1">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-emerald-500" />
                <a href={`mailto:${profile.email}`} className="hover:text-primary transition-colors">
                  {profile.email}
                </a>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-4">
              <Link
                href="/projects"
                prefetch={true}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary-hover shadow-lg shadow-sky-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>{ctaProjects}</span>
                <ArrowDown className="w-4 h-4" />
              </Link>

              <Link
                href="/resume"
                prefetch={true}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-card/80 backdrop-blur-md text-foreground font-semibold text-sm hover:bg-muted-background transition-all hover:border-primary/40"
              >
                <Download className="w-4 h-4 text-primary" />
                <span>{ctaResume}</span>
              </Link>

              <Link
                href="/contact"
                prefetch={true}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border bg-card/40 text-foreground/80 font-semibold text-sm hover:text-foreground hover:bg-muted-background transition-colors"
              >
                <Mail className="w-4 h-4 text-emerald-500" />
                <span>{ctaContact}</span>
              </Link>
            </div>

            {/* Social Links Row */}
            {socialLinks.length > 0 && (
              <div className="flex items-center justify-center lg:justify-start gap-2 pt-3">
                <span className="text-xs font-mono text-muted mr-1">Connect:</span>
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg border border-border bg-card/60 hover:bg-muted-background hover:text-primary hover:border-primary/40 transition-all text-muted"
                    aria-label={link.platform}
                    title={link.platform}
                  >
                    {getSocialIcon(link.icon || link.platform)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Profile Image / RT Initial Monogram Showcase */}
          <div className="relative shrink-0 w-64 sm:w-80 lg:w-96 flex flex-col items-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl p-1.5 bg-gradient-to-tr from-sky-500 via-cyan-500 to-emerald-500 shadow-2xl">
              <div className="w-full h-full rounded-[22px] overflow-hidden bg-slate-950 flex flex-col items-center justify-center relative">
                {profile.avatar_url ? (
                  <Image
                    src={profile.avatar_url}
                    alt={profile.full_name}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  // Clean Initials Monogram Placeholder (as requested in Section 4)
                  <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
                    <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-white/10 flex items-center justify-center shadow-inner">
                      <span className="font-mono font-black text-5xl tracking-tighter">
                        <span className="text-sky-400">R</span>
                        <span className="text-emerald-400 -ml-1">T</span>
                      </span>
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-base tracking-tight">
                        R.N. Thirukailash
                      </h3>
                      <p className="text-xs font-mono text-sky-400/80">
                        1st Dan Black Belt • Full-Stack
                      </p>
                    </div>
                  </div>
                )}

                {/* Floating Martial Arts Discipline Badge */}
                <div className="absolute -bottom-1 -right-1 bg-slate-900/90 backdrop-blur-md border border-emerald-500/40 px-3.5 py-1.5 rounded-xl shadow-lg flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-xs font-mono font-semibold text-emerald-400">
                    Shorin-Ryu Karate
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

