import React from "react";
import Link from "next/link";
import { Skill, SkillCategory } from "@/lib/db/types";
import { SectionBackdrop } from "@/components/public/SectionBackdrop";
import { SkillBrandIcon } from "@/components/public/SkillBrandIcon";
import { ArrowRight } from "lucide-react";

interface SkillsSectionProps {
  skills: Skill[];
  categories: SkillCategory[];
  headingAs?: "h1" | "h2";
  showExploreLink?: boolean;
}

export function SkillsSection({
  skills,
  categories,
  headingAs = "h1",
  showExploreLink = false,
}: SkillsSectionProps) {
  const skillsByCategory = categories
    .map((cat) => {
      const catSkills = skills.filter(
        (s) => s.category_id === cat.id || s.category_name === cat.name
      );
      const rated = catSkills.filter(
        (s) => typeof s.proficiency === "number" && !Number.isNaN(s.proficiency)
      );
      const avgProficiency =
        rated.length > 0
          ? Math.round(
              rated.reduce((sum, s) => sum + (s.proficiency ?? 0), 0) / rated.length
            )
          : null;

      return {
        ...cat,
        skills: catSkills,
        avgProficiency,
      };
    })
    .filter((cat) => cat.skills.length > 0);

  const featuredCount = skills.filter((s) => s.is_featured).length;
  const ratedSkills = skills.filter(
    (s) => typeof s.proficiency === "number" && !Number.isNaN(s.proficiency)
  );
  const overallProficiency =
    ratedSkills.length > 0
      ? Math.round(
          ratedSkills.reduce((sum, s) => sum + (s.proficiency ?? 0), 0) /
            ratedSkills.length
        )
      : null;

  const HeadingTag = headingAs;

  // SVG ring geometry
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const ringOffset =
    overallProficiency !== null
      ? circumference - (overallProficiency / 100) * circumference
      : 0;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f7faff] to-[#eef4ff] dark:from-[#090d16] dark:via-[#0b1120] dark:to-[#0f172a] py-14 sm:py-20">
      <SectionBackdrop variant="skills" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        {/* Heading & Subtitle */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <HeadingTag className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0f2347] dark:text-white">
              My Skills
            </HeadingTag>
            <p className="text-base sm:text-lg font-medium text-slate-600 dark:text-slate-300 mt-2">
              Technologies &amp; Tools I Work With
            </p>
          </div>

          {showExploreLink && (
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#155eef] hover:text-[#0d47a1] dark:text-sky-400 group self-start sm:self-auto"
            >
              <span>View Complete Skills Matrix</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* 3-Column Reference Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Card: Circular Proficiency Indicator */}
          <div className="lg:col-span-3 rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-blue-100/90 dark:border-slate-800 shadow-[0_12px_36px_-12px_rgba(37,99,235,0.14)] p-6 sm:p-8 flex flex-col items-center justify-center text-center">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-40 h-40 -rotate-90" viewBox="0 0 140 140" aria-hidden="true">
                <defs>
                  <linearGradient id="skillsRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#1d4ed8" />
                    <stop offset="50%" stopColor="#2563eb" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="12"
                  className="text-blue-100/80 dark:text-slate-800"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="url(#skillsRingGradient)"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center px-3">
                {overallProficiency !== null ? (
                  <>
                    <span className="text-3xl font-extrabold text-[#0f2347] dark:text-white leading-none">
                      {overallProficiency}%
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1.5">
                      {skills.length} Skills
                    </span>
                  </>
                ) : (
                  <>
                    <span className="text-3xl font-extrabold text-[#0f2347] dark:text-white leading-none">
                      {skills.length}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mt-1.5">
                      Active Skills
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="mt-5 space-y-1">
              <h3 className="text-base font-bold text-[#0f2347] dark:text-white">
                Overall Proficiency
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {skillsByCategory.length} Domains · {featuredCount} Core
              </p>
            </div>
          </div>

          {/* Middle Card: Categorized Skills with Horizontal Bars */}
          <div className="lg:col-span-5 rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-blue-100/90 dark:border-slate-800 shadow-[0_12px_36px_-12px_rgba(37,99,235,0.14)] p-6 sm:p-7 flex flex-col justify-center space-y-4">
            {skillsByCategory.map((category) => (
              <div key={category.id} className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold text-[#0f2347] dark:text-white truncate">
                    {category.name}
                  </h3>
                  <span className="text-[11px] font-semibold text-[#155eef] dark:text-sky-400 bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 px-2 py-0.5 rounded-full shrink-0">
                    {category.avgProficiency !== null
                      ? `${category.avgProficiency}%`
                      : `${category.skills.length} ${category.skills.length === 1 ? "tool" : "tools"}`}
                  </span>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                  {category.skills.map((s) => s.name).join(", ")}
                </p>

                <div
                  className="h-2.5 w-full rounded-full bg-[#e8effa] dark:bg-slate-800 overflow-hidden"
                  aria-label={
                    category.avgProficiency !== null
                      ? `${category.name}: ${category.avgProficiency}%`
                      : `${category.name}: ${category.skills.length} technologies`
                  }
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0d47a1] via-[#2563eb] to-[#38bdf8] transition-all duration-500"
                    style={{
                      width:
                        category.avgProficiency !== null
                          ? `${category.avgProficiency}%`
                          : "100%",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Technology Logos Grid */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div
              className={`grid gap-3.5 ${
                skills.length > 12 ? "grid-cols-3 sm:grid-cols-4" : "grid-cols-3"
              }`}
            >
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  title={`${skill.name} (${skill.category_name || "Technology"})`}
                  className="group aspect-square rounded-2xl bg-white/95 dark:bg-slate-900/90 border border-blue-100/90 dark:border-slate-800 shadow-[0_8px_24px_-8px_rgba(37,99,235,0.12)] hover:shadow-lg hover:border-blue-300/80 dark:hover:border-sky-500/40 hover:-translate-y-0.5 transition-all p-2.5 flex flex-col items-center justify-center gap-1.5 text-center"
                >
                  <SkillBrandIcon
                    name={skill.name}
                    icon={skill.icon}
                    className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-200 group-hover:scale-110"
                  />
                  <span className="text-[11px] font-semibold text-[#0f2347] dark:text-slate-200 line-clamp-1 w-full">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
