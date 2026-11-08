import React from "react";
import { PublicLayout } from "@/components/public/PublicLayout";
import { getSkills, getSkillCategories } from "@/lib/db/queries";
import {
  Code2,
  Sparkles,
  Layers,
  Database,
  Server,
  Globe,
  Terminal,
  Cpu,
} from "lucide-react";

export default async function SkillsPage() {
  const [skills, categories] = await Promise.all([
    getSkills(),
    getSkillCategories(),
  ]);

  // Group skills by category
  const skillsByCategory = categories.map((cat) => ({
    ...cat,
    skills: skills.filter((s) => s.category_id === cat.id || s.category_name === cat.name),
  })).filter((cat) => cat.skills.length > 0);

  return (
    <PublicLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 text-xs font-semibold">
            <Code2 className="w-3.5 h-3.5" />
            <span>Technical Capabilities</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-foreground">
            Technical Skills & Engineering Toolkit
          </h1>
          <p className="text-base sm:text-lg text-muted leading-relaxed">
            A comprehensive, database-backed directory of my technical competencies across modern web engineering, relational architecture, and tooling. Organized strictly by practical domain proficiency.
          </p>
        </div>

        {/* Grouped Skills Matrix */}
        <div className="space-y-12">
          {skillsByCategory.map((category) => (
            <div key={category.id} className="space-y-5">
              <div className="flex items-center gap-3 border-b border-border pb-3">
                <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold text-xs">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    {category.name}
                  </h2>
                  <span className="text-xs text-muted font-mono">
                    {category.skills.length} competencies
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.id}
                    className="p-4 rounded-xl border border-border bg-card/60 backdrop-blur-md hover:border-primary/50 hover:bg-card transition-all hover:scale-[1.02] flex items-center justify-between gap-3 group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-muted-background flex items-center justify-center font-mono font-bold text-xs text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shrink-0">
                        <Sparkles className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-semibold text-foreground truncate">
                        {skill.name}
                      </span>
                    </div>

                    {skill.is_featured && (
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" title="Core featured skill" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </PublicLayout>
  );
}

