import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Project } from "@/lib/db/types";
import { ArrowUpRight, Github, ExternalLink, Sparkles, Layers } from "lucide-react";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
}

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <div
      className={`group relative flex flex-col rounded-2xl border border-border bg-card/70 backdrop-blur-md overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:-translate-y-1 ${
        featured ? "md:col-span-2" : ""
      }`}
    >
      {/* Cover Image Area */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900 border-b border-border/50">
        {project.cover_image_url ? (
          <Image
            src={project.cover_image_url}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 text-center">
            <Layers className="w-10 h-10 text-sky-400/50 mb-2" />
            <span className="text-xs font-mono text-muted uppercase tracking-wider">
              {project.category} Project
            </span>
          </div>
        )}

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span className="px-2.5 py-1 text-[11px] font-semibold rounded-full bg-slate-950/80 backdrop-blur-md text-sky-400 border border-sky-500/30">
            {project.category}
          </span>
          {project.dev_status && (
            <span
              className={`px-2.5 py-1 text-[11px] font-medium rounded-full backdrop-blur-md border ${
                project.dev_status === "Completed"
                  ? "bg-emerald-950/80 text-emerald-400 border-emerald-500/30"
                  : "bg-amber-950/80 text-amber-400 border-amber-500/30"
              }`}
            >
              {project.dev_status}
            </span>
          )}
        </div>

        {project.is_featured && (
          <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-full bg-amber-500/20 backdrop-blur-md text-amber-400 border border-amber-500/40">
            <Sparkles className="w-3 h-3" />
            <span>Featured</span>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <Link href={`/projects/${project.slug}`} className="block group-hover:text-primary transition-colors">
            <h3 className="text-xl font-bold tracking-tight text-foreground line-clamp-1">
              {project.title}
            </h3>
          </Link>
          <p className="text-sm text-muted line-clamp-2 leading-relaxed">
            {project.short_description}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="px-2.5 py-0.5 text-xs font-mono rounded-md bg-muted-background text-foreground/80 border border-border"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="px-2 py-0.5 text-xs font-mono rounded-md bg-muted-background text-muted border border-border">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover group/link"
          >
            <span>Explore Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
          </Link>

          <div className="flex items-center gap-2">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg border border-border text-muted hover:text-foreground hover:bg-muted-background transition-colors"
                title="View GitHub Repository"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 rounded-lg border border-border text-muted hover:text-foreground hover:bg-muted-background transition-colors"
                title="View Live Application"
                aria-label="Live Application"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

