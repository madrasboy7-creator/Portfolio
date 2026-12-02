import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PublicLayout } from "@/components/public/PublicLayout";
import { getProjectBySlug, getProjects } from "@/lib/db/queries";
import {
  ArrowLeft,
  Github,
  ExternalLink,
  CheckCircle2,
  Target,
  Sparkles,
  Layers,
  Code2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <PublicLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Projects</span>
        </Link>

        {/* Hero Title and Meta */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
              {project.category} Project
            </span>
            <span className="px-3 py-1 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              Status: {project.dev_status}
            </span>
            {project.is_featured && (
              <span className="px-3 py-1 text-xs font-semibold rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-foreground">
            {project.title}
          </h1>

          <p className="text-base sm:text-xl text-muted leading-relaxed">
            {project.short_description}
          </p>

          {/* Action Buttons (Strictly only when valid URLs exist!) */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.demo_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover shadow-lg transition-all"
              >
                <span>Launch Live Application</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border bg-card text-foreground font-semibold text-xs hover:bg-muted-background transition-all"
              >
                <Github className="w-4 h-4" />
                <span>View Source Code</span>
              </a>
            )}
          </div>
        </div>

        {/* Cover Image */}
        {project.cover_image_url && (
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-border shadow-2xl bg-slate-950">
            <Image
              src={project.cover_image_url}
              alt={project.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Tech Stack Matrix */}
        <div className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur-md space-y-3">
          <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted flex items-center gap-2">
            <Code2 className="w-4 h-4 text-primary" />
            <span>Technologies & Engineering Stack</span>
          </h3>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-muted-background border border-border text-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Project Objective */}
        {project.objective && (
          <div className="p-6 sm:p-8 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-500 font-mono flex items-center gap-2">
              <Target className="w-4 h-4" />
              <span>Project Objective & Vision</span>
            </h3>
            <p className="text-base text-foreground/90 leading-relaxed">
              {project.objective}
            </p>
          </div>
        )}

        {/* Full Architectural Description */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground">
            Architecture & Implementation Overview
          </h2>
          <div className="prose dark:prose-invert max-w-none text-foreground/80 leading-relaxed text-base space-y-4">
            <p>{project.full_description}</p>
          </div>
        </div>

        {/* Key Features */}
        {project.features && project.features.length > 0 && (
          <div className="space-y-6 border-t border-border pt-10">
            <h2 className="text-2xl font-bold text-foreground">
              Key Capabilities & Features
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {project.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl border border-border bg-card/40 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm text-foreground/90 leading-relaxed">
                    {feat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Gallery Images (if available) */}
        {project.gallery_images && project.gallery_images.length > 1 && (
          <div className="space-y-6 border-t border-border pt-10">
            <h2 className="text-2xl font-bold text-foreground">
              Visual Highlights & Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {project.gallery_images.map((img, idx) => (
                <div
                  key={idx}
                  className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-border bg-slate-950"
                >
                  <Image
                    src={img}
                    alt={`${project.title} screenshot ${idx + 1}`}
                    fill
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Navigation */}
        <div className="pt-10 border-t border-border flex items-center justify-between">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:text-primary-hover"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Explore Other Projects</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary-hover"
          >
            <span>Inquire About Similar Work</span>
          </Link>
        </div>
      </div>
    </PublicLayout>
  );
}

