import React from "react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { getActiveResume, getProfile, getExperiences, getEducation, getSkills } from "@/lib/db/queries";
import {
  Download,
  FileText,
  Calendar,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Code2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ResumePage() {
  const [resume, profile, experiences, educationList, skills] = await Promise.all([
    getActiveResume(),
    getProfile(),
    getExperiences(),
    getEducation(),
    getSkills(),
  ]);

  return (
    <PublicLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header & Download Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 sm:p-8 rounded-3xl border border-border bg-card/60 backdrop-blur-md">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-500 text-xs font-semibold">
              <FileText className="w-3.5 h-3.5" />
              <span>Official Curriculum Vitae</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-foreground">
              {resume.title}
            </h1>
            <p className="text-xs font-mono text-muted flex items-center gap-2">
              <span>Version: {resume.version}</span>
              <span>•</span>
              <span>Size: {resume.file_size || "PDF Document"}</span>
            </p>
          </div>

          <a
            href={resume.file_url}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-primary text-primary-foreground font-bold text-sm hover:bg-primary-hover shadow-lg shadow-sky-500/20 transition-all hover:scale-105 shrink-0"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>

        {/* Structured Web Resume Preview */}
        <div className="rounded-3xl border border-border bg-card/90 p-8 sm:p-12 shadow-xl space-y-10">
          {/* Header */}
          <div className="border-b border-border pb-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl font-black text-foreground tracking-tight">
                {profile.full_name}
              </h2>
              <p className="text-base font-medium text-primary font-mono">
                {profile.title}
              </p>
              <p className="text-xs text-muted">
                {profile.location} • {profile.email}
              </p>
            </div>
            <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-mono font-semibold text-emerald-500 self-start">
              {profile.brand_statement}
            </div>
          </div>

          {/* Professional Summary */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted font-mono flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              <span>Professional Summary</span>
            </h3>
            <p className="text-sm sm:text-base text-foreground/80 leading-relaxed">
              {profile.bio}
            </p>
          </div>

          {/* Experience */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted font-mono flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-primary" />
              <span>Experience & Roles</span>
            </h3>
            <div className="space-y-6">
              {experiences.map((exp) => (
                <div key={exp.id} className="space-y-2 border-l-2 border-border pl-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-base font-bold text-foreground">
                      {exp.position} — <span className="text-primary font-normal">{exp.organization}</span>
                    </h4>
                    <span className="text-xs font-mono text-muted">
                      {exp.start_date} – {exp.is_current ? "Present" : exp.end_date}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-muted">
                    {exp.description}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="text-xs text-foreground/80 flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted font-mono flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span>Education</span>
            </h3>
            {educationList.map((edu) => (
              <div key={edu.id} className="space-y-1 border-l-2 border-border pl-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <h4 className="text-base font-bold text-foreground">
                    {edu.degree}
                  </h4>
                  <span className="text-xs font-mono text-muted">
                    {edu.start_year} – {edu.graduation_year} ({edu.current_status})
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-primary">
                  {edu.institution}
                </p>
                {edu.description && (
                  <p className="text-xs text-muted pt-1">
                    {edu.description}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Skills Summary */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-muted font-mono flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              <span>Technical Skills</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-2.5 py-1 text-xs font-mono rounded-md bg-muted-background border border-border text-foreground"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
}

