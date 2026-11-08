import React from "react";
import Link from "next/link";
import { PublicLayout } from "@/components/public/PublicLayout";
import { getProfile, getEducation } from "@/lib/db/queries";
import {
  GraduationCap,
  ShieldCheck,
  Target,
  Flame,
  Award,
  Calendar,
  Building2,
  CheckCircle,
  ArrowRight,
  Code2,
} from "lucide-react";

export default async function AboutPage() {
  const [profile, educationList] = await Promise.all([
    getProfile(),
    getEducation(),
  ]);

  return (
    <PublicLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header Title */}
        <div className="space-y-4 text-center sm:text-left border-b border-border pb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Personal Brand & Philosophy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            About Me
          </h1>
          <p className="text-lg text-muted max-w-2xl font-mono">
            "Discipline Beyond Code" — The union of martial arts rigor and software engineering excellence.
          </p>
        </div>

        {/* Narrative & Bio Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-6 text-foreground/90 leading-relaxed text-base">
            <h2 className="text-2xl font-bold text-foreground">
              Engineering with Focus and Intent
            </h2>
            <p>
              I am <span className="font-semibold text-primary">R.N. Thirukailash</span>, a dedicated Full-Stack Developer and BCA student based in Chennai, Tamil Nadu, India. My development journey began with an insatiable curiosity about how scalable software connects communities, automates tedious workflows, and solves tangible problems.
            </p>
            <p>
              Beyond the terminal, I am a <strong className="text-foreground">1st Dan Black Belt</strong> in International Shorin-Ryu Karate and a two-time State Championship Winner. The daily discipline required to perfect complex Katas and withstand tactical sparring directly translates into the way I write code: clean, structured, thoroughly tested, and resilient against edge cases.
            </p>
            <p>
              Whether architecting full-stack web applications with Next.js and Supabase, optimizing relational database schemas, or designing responsive interfaces with Tailwind CSS, I approach every engineering sprint with relentless perseverance and an eagerness to master modern tools.
            </p>
          </div>

          {/* Quick Stat / Highlights Card */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-md p-6 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted font-mono">
                Key Attributes
              </h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>1st Dan Black Belt</strong> (Shorin-Ryu Karate)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>President</strong>, BCA Coding Club</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span><strong>Two-time</strong> State Champion</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>BCA Expected Graduation: <strong>2027</strong></span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-sky-500/30 bg-sky-500/5 p-6 space-y-2">
              <span className="text-xs font-mono font-semibold text-sky-400 uppercase">
                Location
              </span>
              <p className="text-sm font-medium text-foreground">
                Chennai, Tamil Nadu, India
              </p>
              <p className="text-xs text-muted">
                Open to local roles, internships, and remote global engineering teams.
              </p>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="space-y-8 border-t border-border pt-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Formal Education
              </h2>
              <p className="text-xs text-muted font-mono">
                Academic foundation and computer science fundamentals
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {educationList.map((edu) => (
              <div
                key={edu.id}
                className="p-6 sm:p-8 rounded-2xl border border-border bg-card/60 backdrop-blur-md space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      {edu.current_status || "In Progress"}
                    </span>
                    <h3 className="text-xl font-bold text-foreground mt-2">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-primary flex items-center gap-1.5 mt-0.5">
                      <Building2 className="w-4 h-4" />
                      <span>{edu.institution}</span>
                    </p>
                  </div>

                  <div className="text-xs font-mono text-muted flex items-center gap-1 self-start sm:self-auto">
                    <Calendar className="w-4 h-4" />
                    <span>{edu.start_year} – {edu.graduation_year}</span>
                  </div>
                </div>

                {edu.description && (
                  <p className="text-sm text-muted leading-relaxed pt-2">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Core Pillars / Strengths */}
        <div className="space-y-8 border-t border-border pt-12">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Core Engineering Pillars
            </h2>
            <p className="text-xs text-muted font-mono mt-1">
              Guiding standards embedded in every software initiative
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-border bg-card/40 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold">
                <Code2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-foreground">
                Clean Architecture
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Emphasis on modular code, strong TypeScript typing, robust data contracts, and separation of concerns.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card/40 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                <Flame className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-foreground">
                Martial Discipline
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Steadfast consistency, meticulous attention to detail, and calm composure when resolving complex bugs.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-border bg-card/40 space-y-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-base text-foreground">
                Continuous Growth
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                Relentless hunger to explore bleeding-edge frameworks, performance patterns, and collaborative leadership.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="pt-8 border-t border-border flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-foreground text-lg">Interested in working together?</h3>
            <p className="text-xs text-muted">Let's discuss how I can contribute to your project or team.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover shadow-sm transition-all"
          >
            <span>Reach Out Directly</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </PublicLayout>
  );
}

