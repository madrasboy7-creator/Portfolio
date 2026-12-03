import React from "react";
import Link from "next/link";
import { Profile, SocialLink } from "@/lib/db/types";
import { SectionBackdrop } from "@/components/public/SectionBackdrop";
import { PortraitShowcase } from "@/components/public/PortraitShowcase";
import {
  ArrowDown,
  ArrowRight,
  Award,
  Code2,
  Download,
  Facebook,
  Github,
  Instagram,
  Layers,
  Linkedin,
  Mail,
} from "lucide-react";

export interface HeroStatItem {
  value: string;
  label: string;
  icon: "projects" | "achievement" | "skills";
}

interface HeroProps {
  profile: Profile;
  heroSettings?: Record<string, any>;
  socialLinks?: SocialLink[];
  stats?: HeroStatItem[];
}

export function Hero({ profile, heroSettings, socialLinks = [], stats = [] }: HeroProps) {
  const title = heroSettings?.title || profile.full_name;
  const subtitle = heroSettings?.subtitle || profile.bio;
  const ctaProjects = heroSettings?.cta_projects_label || "View My Projects";
  const ctaResume = heroSettings?.cta_resume_label || "Download Resume";
  const tagline = profile.brand_statement || heroSettings?.highlighted_phrase || "Discipline Beyond Code";

  const getSocialIcon = (platform: string) => {
    const p = platform.toLowerCase();
    if (p.includes("github")) return <Github className="w-4 h-4" />;
    if (p.includes("linkedin")) return <Linkedin className="w-4 h-4" />;
    if (p.includes("instagram")) return <Instagram className="w-4 h-4" />;
    if (p.includes("facebook")) return <Facebook className="w-4 h-4" />;
    return <Mail className="w-4 h-4" />;
  };

  const getStatIcon = (icon: HeroStatItem["icon"]) => {
    if (icon === "projects") return <Layers className="w-5 h-5 text-[#155eef] dark:text-sky-400" />;
    if (icon === "achievement") return <Award className="w-5 h-5 text-[#155eef] dark:text-sky-400" />;
    return <Code2 className="w-5 h-5 text-[#155eef] dark:text-sky-400" />;
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f7faff] to-[#eef4ff] dark:from-[#090d16] dark:via-[#0b1120] dark:to-[#0f172a] pt-8 pb-16 sm:pt-12 sm:pb-24">
      <SectionBackdrop variant="hero" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Left Column: Greeting, Name, Designation, Tagline, CTAs, Socials & Stats */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-5 hero-entrance-item">
            <div className="space-y-2">
              <p className="text-lg sm:text-xl font-semibold text-[#0f2347] dark:text-slate-200">
                Hello, I&apos;m
              </p>

              <h1 className="hero-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#0ea5e9] bg-clip-text text-transparent">
                <span className="line-wrap">
                  <span className="line-inner">{title}</span>
                </span>
              </h1>

              <p className="text-base sm:text-xl font-bold text-[#0f2347] dark:text-slate-100 pt-1">
                {profile.title}
              </p>
            </div>

            {/* Highlighted Tagline */}
            <p className="text-sm sm:text-base font-bold tracking-wide text-[#155eef] dark:text-sky-400">
              {tagline}
            </p>

            {/* Short Introduction */}
            <p className="hero-subtext text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {profile.short_intro || subtitle}
            </p>

            {/* Primary Action Buttons */}
            <div className="hero-actions flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <Link
                href="/projects"
                prefetch={true}
                className="magnetic inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0d47a1] hover:bg-[#0a3880] text-white font-semibold text-sm shadow-lg shadow-blue-900/15 transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{ctaProjects}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                href="/resume"
                prefetch={true}
                className="magnetic inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[#0f2347] dark:text-slate-100 font-semibold text-sm shadow-sm hover:border-blue-300 hover:bg-blue-50/50 dark:hover:bg-slate-800 transition-all"
              >
                <Download className="w-4 h-4 text-[#155eef] dark:text-sky-400" />
                <span>{ctaResume}</span>
              </Link>
            </div>

            {/* Social Media Icons */}
            {socialLinks.length > 0 && (
              <div className="flex items-center justify-center lg:justify-start gap-2.5 pt-2">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="magnetic w-9 h-9 rounded-full bg-[#0f2347] hover:bg-[#155eef] dark:bg-slate-800 dark:hover:bg-sky-500 text-white flex items-center justify-center shadow-sm transition-all hover:-translate-y-0.5"
                    aria-label={link.platform}
                    title={link.platform}
                  >
                    {getSocialIcon(link.icon || link.platform)}
                  </a>
                ))}
              </div>
            )}

            {/* Bottom Statistics Row */}
            {stats.length > 0 && (
              <div className="pt-5 border-t border-blue-100/90 dark:border-slate-800 flex flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10">
                {stats.map((stat, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-left">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-800/80 border border-blue-100 dark:border-slate-700 flex items-center justify-center shrink-0">
                      {getStatIcon(stat.icon)}
                    </div>
                    <div>
                      <div className="text-xl sm:text-2xl font-extrabold text-[#0f2347] dark:text-white leading-none">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Prominent Portrait Showcase */}
          <div className="lg:col-span-5 relative flex flex-col items-center hero-visual-entrance">
            <PortraitShowcase
              avatarUrl={profile.avatar_url}
              fullName={profile.full_name}
              subtitle={tagline}
              variant="hero"
            />
          </div>
        </div>

        {/* Circular Scroll-Down Button */}
        <div className="mt-8 lg:mt-4 flex justify-center lg:justify-end">
          <a
            href="#featured-projects"
            aria-label="Scroll to next section"
            title="Scroll down"
            className="magnetic w-10 h-10 rounded-full bg-[#155eef] hover:bg-[#0d47a1] text-white shadow-lg shadow-blue-600/25 flex items-center justify-center transition-all hover:translate-y-0.5"
          >
            <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
