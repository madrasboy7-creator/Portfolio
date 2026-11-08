import React from "react";
import Link from "next/link";
import { PublicLayout } from "@/components/public/PublicLayout";
import { Hero } from "@/components/public/Hero";
import { ProjectCard } from "@/components/public/ProjectCard";
import { CertificateModal } from "@/components/public/CertificateModal";
import {
  getProfile,
  getProjects,
  getSkills,
  getExperiences,
  getAchievements,
  getSocialLinks,
  getSiteSettings,
} from "@/lib/db/queries";
import {
  ArrowRight,
  Code2,
  Briefcase,
  Award,
  Layers,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Building2,
} from "lucide-react";

export default async function HomePage() {
  const [
    profile,
    featuredProjects,
    featuredSkills,
    experiences,
    achievements,
    socialLinks,
    heroSettings,
    sectionsSettings,
  ] = await Promise.all([
    getProfile(),
    getProjects({ featuredOnly: true, limit: 4 }),
    getSkills(true),
    getExperiences(),
    getAchievements(true),
    getSocialLinks(),
    getSiteSettings("hero"),
    getSiteSettings("sections"),
  ]);

  return (
    <PublicLayout>
      {/* 1. Hero Section */}
      <Hero
        profile={profile}
        heroSettings={heroSettings}
        socialLinks={socialLinks}
      />

      {/* 2. Featured Projects Section */}
      <section className="py-20 border-t border-border/60 bg-muted-background/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-500 text-xs font-semibold mb-3">
                <Layers className="w-3.5 h-3.5" />
                <span>Featured Engineering</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                Selected Projects
              </h2>
              <p className="text-muted text-sm sm:text-base mt-2 max-w-xl">
                Real-world web platforms, digital systems, and full-stack solutions built with modern architecture.
              </p>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover group self-start md:self-auto"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Technical Skills Preview */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold mb-3">
              <Code2 className="w-3.5 h-3.5" />
              <span>Core Stack</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
              Technical Proficiencies
            </h2>
            <p className="text-muted text-sm sm:text-base mt-2">
              A disciplined, production-tested toolkit covering full-stack web engineering, databases, and UI systems.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {featuredSkills.map((skill) => (
              <div
                key={skill.id}
                className="group p-4 rounded-xl border border-border bg-card/60 backdrop-blur-md hover:border-primary/50 hover:bg-card transition-all hover:scale-[1.02] flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center font-mono font-bold text-xs shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="overflow-hidden">
                  <h4 className="text-sm font-semibold text-foreground truncate">
                    {skill.name}
                  </h4>
                  <span className="text-[11px] text-muted truncate block">
                    {skill.category_name || "Development"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/skills"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card text-xs font-semibold text-foreground hover:bg-muted-background transition-colors"
            >
              <span>View Complete Skills Matrix</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Experience & Leadership Highlight */}
      <section className="py-20 border-t border-border bg-muted-background/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-500 text-xs font-semibold mb-3">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Career Milestones</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                Experience & Leadership
              </h2>
              <p className="text-muted text-sm sm:text-base mt-2 max-w-xl">
                Industry internship experience and collegiate leadership driving technical development.
              </p>
            </div>

            <Link
              href="/experience"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover group self-start md:self-auto"
            >
              <span>View Full Timeline</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experiences.map((exp) => (
              <div
                key={exp.id}
                className="p-6 rounded-2xl border border-border bg-card/70 backdrop-blur-md space-y-4 hover:border-primary/40 transition-colors"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                      {exp.employment_type}
                    </span>
                    <h3 className="text-lg font-bold text-foreground mt-2">
                      {exp.position}
                    </h3>
                    <p className="text-xs font-semibold text-primary flex items-center gap-1.5 mt-0.5">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>{exp.organization}</span>
                    </p>
                  </div>
                  <div className="text-xs font-mono text-muted flex items-center gap-1 shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {exp.start_date} – {exp.is_current ? "Present" : exp.end_date}
                    </span>
                  </div>
                </div>

                <p className="text-sm text-muted leading-relaxed line-clamp-3">
                  {exp.description}
                </p>

                <ul className="space-y-1.5 pt-2 border-t border-border">
                  {exp.responsibilities.slice(0, 2).map((resp, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-foreground/80">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Discipline & Achievements Highlight */}
      <section className="py-20 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-500 text-xs font-semibold mb-3">
                <Award className="w-3.5 h-3.5" />
                <span>Martial Arts & Accolades</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-foreground">
                Discipline Beyond Code
              </h2>
              <p className="text-muted text-sm sm:text-base mt-2 max-w-xl">
                The mental resilience, focus, and precision developed on the tatami translated directly into software engineering.
              </p>
            </div>

            <Link
              href="/achievements"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover group self-start md:self-auto"
            >
              <span>Explore All Accolades</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((ach) => (
              <CertificateModal key={ach.id} achievement={ach} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call to Action Banner */}
      <section className="py-16 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl border border-sky-500/30 bg-gradient-to-r from-sky-950/40 via-slate-900 to-emerald-950/40 p-8 sm:p-12 text-center space-y-6 overflow-hidden shadow-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/20 text-sky-400 text-xs font-semibold border border-sky-500/30">
              <ShieldCheck className="w-4 h-4" />
              <span>Ready for High-Impact Contributions</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight max-w-2xl mx-auto">
              Looking for a disciplined full-stack developer who delivers?
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
              Whether you have an internship position, full-time role, or collaborative engineering venture, I'm ready to bring focus and clean code to your team.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary-hover shadow-lg transition-transform hover:scale-105"
              >
                Start a Conversation
              </Link>
              <Link
                href="/resume"
                className="px-6 py-3 rounded-xl border border-white/20 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors backdrop-blur-md"
              >
                Download Resume (PDF)
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}

