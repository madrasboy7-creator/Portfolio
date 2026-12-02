import React from "react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { getExperiences } from "@/lib/db/queries";
import {
  Briefcase,
  Calendar,
  Building2,
  CheckCircle2,
  Users,
  ShieldCheck,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ExperiencePage() {
  const experiences = await getExperiences();

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-500 text-xs font-semibold">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Community</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            Professional Experience & Leadership
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            Hands-on software development internships, engineering initiatives, and collegiate leadership commanding technical teams.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-border ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="relative group">
              {/* Timeline Indicator Dot */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary group-hover:scale-125 group-hover:bg-primary transition-all shadow-sm" />

              <div className="p-6 sm:p-8 rounded-2xl border border-border bg-card/60 backdrop-blur-md space-y-5 hover:border-primary/40 transition-all shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                        {exp.employment_type}
                      </span>
                      {exp.is_current && (
                        <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          Active Role
                        </span>
                      )}
                    </div>

                    <h2 className="text-xl sm:text-2xl font-bold text-foreground mt-2">
                      {exp.position}
                    </h2>

                    <p className="text-sm font-semibold text-primary flex items-center gap-1.5 mt-1">
                      <Building2 className="w-4 h-4" />
                      <span>{exp.organization}</span>
                    </p>
                  </div>

                  <div className="text-xs font-mono text-muted flex items-center gap-1.5 self-start sm:self-auto bg-muted-background px-3 py-1.5 rounded-lg border border-border">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>
                      {exp.start_date} – {exp.is_current ? "Present" : exp.end_date}
                    </span>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
                  {exp.description}
                </p>

                {/* Key Responsibilities */}
                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted font-mono">
                      Core Responsibilities & Impact
                    </h4>
                    <div className="space-y-2">
                      {exp.responsibilities.map((resp, rIdx) => (
                        <div key={rIdx} className="flex items-start gap-2.5 text-sm text-foreground/80">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{resp}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}

