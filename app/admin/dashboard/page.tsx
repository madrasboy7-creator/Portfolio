import React from "react";
import Link from "next/link";
import { getDashboardStats, getProjects } from "@/lib/db/queries";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { ContactMessage } from "@/lib/db/types";
import {
  FolderGit2,
  Code2,
  Briefcase,
  Award,
  Mail,
  Plus,
  ArrowUpRight,
  Eye,
  FileText,
  User,
  Settings,
  CheckCircle2,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  await requireAdminOrRedirect();

  const [stats, projects] = await Promise.all([
    getDashboardStats(),
    getProjects({ includeAllStatuses: true, limit: 4 }),
  ]);

  let recentMessages: ContactMessage[] = [];
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(3);
      if (data) recentMessages = data as ContactMessage[];
    } catch {
      recentMessages = [];
    }
  }

  const statCards = [
    {
      title: "Total Projects",
      value: stats.totalProjects,
      sub: `${stats.publishedProjects} Published • ${stats.draftProjects} Drafts`,
      icon: FolderGit2,
      color: "text-sky-400 bg-sky-500/10",
      href: "/projects",
    },
    {
      title: "Skills Registered",
      value: stats.totalSkills,
      sub: `Across ${stats.skillCategories} Categories`,
      icon: Code2,
      color: "text-emerald-400 bg-emerald-500/10",
      href: "/skills",
    },
    {
      title: "Achievements",
      value: stats.achievements,
      sub: `${stats.experienceEntries} Experience Entries`,
      icon: Award,
      color: "text-amber-400 bg-amber-500/10",
      href: "/achievements",
    },
    {
      title: "Messages",
      value: stats.totalMessages,
      sub: `${stats.unreadMessages} Unread Inquiries`,
      icon: Mail,
      color:
        stats.unreadMessages > 0
          ? "text-rose-400 bg-rose-500/10"
          : "text-muted bg-muted-background",
      href: "/messages",
    },
    {
      title: "Profile Completion",
      value: `${stats.profileCompletion}%`,
      sub: "Bio, Avatar, Education & Resume",
      icon: CheckCircle2,
      color: "text-cyan-400 bg-cyan-500/10",
      href: "/profile",
    },
  ];

  return (
    <div className="space-y-8">
      <div className="p-6 sm:p-8 rounded-3xl border border-border bg-gradient-to-r from-sky-950/20 via-card to-emerald-950/20 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
        <div className="space-y-2">
          <span className="text-xs font-mono font-semibold text-emerald-500 uppercase tracking-wider">
            Operational Dashboard
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-foreground">
            Portfolio Content Control Center
          </h2>
          <p className="text-xs sm:text-sm text-muted max-w-xl">
            All public portfolio sections are synced with Supabase. Updates to profile, skills, projects, resume, or settings persist directly to the database.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Manage Projects</span>
          </Link>
          <Link
            href="/profile"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card text-foreground font-semibold text-xs hover:bg-muted-background transition-colors"
          >
            <User className="w-4 h-4 text-primary" />
            <span>Edit Profile</span>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Link
              key={idx}
              href={card.href}
              className="p-5 rounded-2xl border border-border bg-card/60 backdrop-blur-md hover:border-primary/40 hover:bg-card transition-all space-y-3 group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-muted">{card.title}</span>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${card.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black text-foreground block">
                  {card.value}
                </span>
                <span className="text-[11px] font-mono text-muted block truncate mt-0.5">
                  {card.sub}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Main Grid: Recent Projects & Messages */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card/60 backdrop-blur-md p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <div>
              <h3 className="font-bold text-base text-foreground">
                Recent Projects
              </h3>
              <p className="text-xs text-muted">
                Published &amp; draft projects in database
              </p>
            </div>
            <Link
              href="/projects"
              className="text-xs font-semibold text-primary hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {projects.length > 0 ? (
              projects.map((project) => (
                <div
                  key={project.id}
                  className="p-4 rounded-xl border border-border bg-card flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-primary/30 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border ${
                          project.status === "published"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                            : "bg-amber-500/10 text-amber-500 border-amber-500/30"
                        }`}
                      >
                        {project.status.toUpperCase()}
                      </span>
                      <span className="text-xs font-mono text-muted">
                        {project.category}
                      </span>
                    </div>
                    <h4 className="font-bold text-sm text-foreground">
                      {project.title}
                    </h4>
                    <p className="text-xs text-muted line-clamp-1">
                      {project.short_description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                    <Link
                      href="/projects"
                      className="px-3 py-1.5 rounded-lg border border-border text-xs font-semibold text-foreground hover:bg-muted-background"
                    >
                      Manage
                    </Link>
                    <a
                      href={`${process.env.NEXT_PUBLIC_PORTFOLIO_URL || ""}/projects/${project.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg border border-border text-muted hover:text-primary"
                      title="Preview on Public Domain"
                    >
                      <Eye className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-muted text-center py-6">
                No projects stored in the database yet.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-md p-6 space-y-4">
            <h3 className="font-bold text-base text-foreground">
              Quick Actions
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                href="/projects"
                className="p-3 rounded-xl border border-border bg-card hover:bg-muted-background transition-colors text-center space-y-1.5"
              >
                <FolderGit2 className="w-4 h-4 text-sky-400 mx-auto" />
                <span className="text-xs font-semibold block text-foreground">
                  Projects CMS
                </span>
              </Link>

              <Link
                href="/skills"
                className="p-3 rounded-xl border border-border bg-card hover:bg-muted-background transition-colors text-center space-y-1.5"
              >
                <Code2 className="w-4 h-4 text-emerald-400 mx-auto" />
                <span className="text-xs font-semibold block text-foreground">
                  Update Skills
                </span>
              </Link>

              <Link
                href="/resume"
                className="p-3 rounded-xl border border-border bg-card hover:bg-muted-background transition-colors text-center space-y-1.5"
              >
                <FileText className="w-4 h-4 text-amber-400 mx-auto" />
                <span className="text-xs font-semibold block text-foreground">
                  Update Resume
                </span>
              </Link>

              <Link
                href="/messages"
                className="p-3 rounded-xl border border-border bg-card hover:bg-muted-background transition-colors text-center space-y-1.5"
              >
                <Mail className="w-4 h-4 text-rose-400 mx-auto" />
                <span className="text-xs font-semibold block text-foreground">
                  View Messages
                </span>
              </Link>

              <Link
                href="/experience"
                className="p-3 rounded-xl border border-border bg-card hover:bg-muted-background transition-colors text-center space-y-1.5"
              >
                <Briefcase className="w-4 h-4 text-indigo-400 mx-auto" />
                <span className="text-xs font-semibold block text-foreground">
                  Experience
                </span>
              </Link>

              <Link
                href="/website-settings"
                className="p-3 rounded-xl border border-border bg-card hover:bg-muted-background transition-colors text-center space-y-1.5"
              >
                <Settings className="w-4 h-4 text-cyan-400 mx-auto" />
                <span className="text-xs font-semibold block text-foreground">
                  Site Settings
                </span>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card/60 backdrop-blur-md p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <h3 className="font-bold text-sm text-foreground">
                Recent Inquiries
              </h3>
              <Link href="/messages" className="text-xs font-semibold text-primary hover:underline">
                View All
              </Link>
            </div>

            {recentMessages.length > 0 ? (
              <div className="space-y-3">
                {recentMessages.map((msg) => (
                  <div key={msg.id} className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-foreground">
                        {msg.full_name}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          msg.status === "unread"
                            ? "bg-rose-500/10 text-rose-400"
                            : "bg-muted-background text-muted"
                        }`}
                      >
                        {msg.status}
                      </span>
                    </div>
                    <p className="text-xs text-muted truncate">{msg.subject}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted text-center py-4">
                No inquiries submitted yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
