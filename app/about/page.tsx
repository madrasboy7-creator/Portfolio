import React from "react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { SectionBackdrop } from "@/components/public/SectionBackdrop";
import { PortraitShowcase } from "@/components/public/PortraitShowcase";
import {
  getProfile,
  getEducation,
  getAchievements,
  getExperiences,
  getSkillCategories,
  getSkills,
} from "@/lib/db/queries";
import {
  GraduationCap,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const [profile, educationList, achievements, experiences, categories, skills] =
    await Promise.all([
      getProfile(),
      getEducation(),
      getAchievements(),
      getExperiences(),
      getSkillCategories(),
      getSkills(),
    ]);

  const primaryAchievement =
    achievements.find((a) => a.is_featured) || achievements[0] || null;
  const leadershipOrRole =
    experiences.find((e) => e.employment_type === "Leadership") ||
    experiences[0] ||
    null;

  // Build real expertise tags from enabled skill categories (fallback to all categories if needed)
  const activeCategoryIds = new Set(skills.map((s) => s.category_id));
  const expertiseTags = categories
    .filter((c) => activeCategoryIds.size === 0 || activeCategoryIds.has(c.id))
    .map((c) => c.name);

  if (
    profile.title.toLowerCase().includes("full-stack") &&
    !expertiseTags.some((t) => t.toLowerCase().includes("full-stack"))
  ) {
    expertiseTags.unshift("Full-Stack Development");
  }

  return (
    <PublicLayout>
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#f7faff] to-[#eef4ff] dark:from-[#090d16] dark:via-[#0b1120] dark:to-[#0f172a] py-10 sm:py-16 rounded-3xl mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 border border-blue-100/70 dark:border-slate-800/80 shadow-[0_20px_60px_-20px_rgba(37,99,235,0.12)]">
        <SectionBackdrop variant="about" />

        <div className="relative z-10 space-y-12">
          {/* Two-Column Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Left Side: Heading, Bio, Icon Info Blocks */}
            <div className="lg:col-span-7 space-y-7">
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0f2347] dark:text-white">
                  About Me
                </h1>
                <div className="w-14 h-1 rounded-full bg-gradient-to-r from-[#155eef] to-[#38bdf8] mt-3" />
              </div>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {profile.bio}
              </p>

              {/* Information Blocks with Icons */}
              <div className="space-y-4 pt-1">
                {/* Education */}
                {educationList.length > 0 && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-[#155eef] dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-sm sm:text-base font-bold text-[#0f2347] dark:text-white">
                        Education
                      </h2>
                      {educationList.map((edu) => (
                        <div key={edu.id} className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          <span className="font-semibold text-[#0f2347]/90 dark:text-slate-100">
                            {edu.degree}
                          </span>
                          {" · "}
                          <span>{edu.institution}</span>
                          {(edu.start_year || edu.graduation_year) && (
                            <span className="text-slate-500 dark:text-slate-400">
                              {" "}
                              ({edu.start_year} – {edu.graduation_year})
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-[#155eef] dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-[#0f2347] dark:text-white">
                      Location
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {profile.location}
                    </p>
                  </div>
                </div>

                {/* Martial Arts / Achievements */}
                {primaryAchievement && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-[#155eef] dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-[#0f2347] dark:text-white">
                        {primaryAchievement.category || "Achievement"}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-[#0f2347]/90 dark:text-slate-100">
                          {primaryAchievement.title}
                        </span>
                        {primaryAchievement.organization ? ` · ${primaryAchievement.organization}` : ""}
                      </p>
                    </div>
                  </div>
                )}

                {/* Leadership / Experience */}
                {leadershipOrRole && (
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-[#155eef] dark:text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-sm sm:text-base font-bold text-[#0f2347] dark:text-white">
                        {leadershipOrRole.employment_type || "Leadership"}
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <span className="font-semibold text-[#0f2347]/90 dark:text-slate-100">
                          {leadershipOrRole.position}
                        </span>
                        {leadershipOrRole.organization ? ` · ${leadershipOrRole.organization}` : ""}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Side: Prominent Portrait over Blue Abstract Shape */}
            <div className="lg:col-span-5 flex justify-center">
              <PortraitShowcase
                avatarUrl={profile.about_avatar_url || null}
                fullName={profile.full_name}
                subtitle={profile.brand_statement}
                variant="about"
              />
            </div>
          </div>

          {/* Bottom Section: Horizontal Rounded Expertise / Interest Tags */}
          {expertiseTags.length > 0 && (
            <div className="rounded-2xl bg-[#f1f6ff]/90 dark:bg-slate-900/80 border border-blue-100/90 dark:border-slate-800 px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                {expertiseTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-blue-100 dark:border-slate-700 text-xs sm:text-sm font-medium text-[#0f2347] dark:text-slate-100 shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
