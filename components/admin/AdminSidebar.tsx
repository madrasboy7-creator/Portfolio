"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { RTLogo } from "@/components/ui/RTLogo";
import { logoutAdminAction } from "@/lib/actions/auth";
import {
  LayoutDashboard,
  User,
  FolderGit2,
  Code2,
  Briefcase,
  GraduationCap,
  Award,
  FileText,
  Mail,
  Share2,
  Settings,
  History,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";

const ADMIN_NAV = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Profile", href: "/profile", icon: User },
  { name: "Projects", href: "/projects", icon: FolderGit2 },
  { name: "Skills", href: "/skills", icon: Code2 },
  { name: "Experience", href: "/experience", icon: Briefcase },
  { name: "Education", href: "/education", icon: GraduationCap },
  { name: "Achievements", href: "/achievements", icon: Award },
  { name: "Resume", href: "/resume", icon: FileText },
  { name: "Messages", href: "/messages", icon: Mail },
  { name: "Social Links", href: "/social-links", icon: Share2 },
  { name: "Website Settings", href: "/website-settings", icon: Settings },
  { name: "Activity Logs", href: "/activity-logs", icon: History },
];

export function AdminSidebar({
  collapsed,
  setCollapsed,
}: {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  async function handleLogout() {
    setLoggingOut(true);
    await logoutAdminAction();
    router.push("/login");
    router.refresh();
  }

  // Helper to determine active link
  const isActive = (href: string) => {
    // Both clean path (e.g. /projects) and internal path (/admin/projects) match!
    return pathname === href || pathname === `/admin${href}` || pathname.startsWith(`${href}/`) || pathname.startsWith(`/admin${href}/`);
  };

  return (
    <aside
      className={`fixed top-0 left-0 bottom-0 z-40 bg-card border-r border-border flex flex-col justify-between transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Top Branding */}
      <div>
        <div className="h-16 flex items-center justify-between px-4 border-b border-border">
          <div className="flex items-center gap-3 overflow-hidden">
            <RTLogo size="sm" href="/dashboard" />
            {!collapsed && (
              <div className="truncate">
                <span className="font-bold text-sm text-foreground block truncate">
                  Admin CMS
                </span>
                <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-wider block">
                  SaaS Control
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg border border-border text-muted hover:text-foreground hover:bg-muted-background transition-colors hidden sm:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1 overflow-y-auto max-h-[calc(100vh-140px)]">
          {ADMIN_NAV.map((item) => {
            const active = isActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                prefetch={true}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors group ${
                  active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted hover:text-foreground hover:bg-muted-background"
                }`}
                title={collapsed ? item.name : undefined}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {!collapsed && <span className="truncate">{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Footer Actions */}
      <div className="p-3 border-t border-border space-y-1">
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors"
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>{loggingOut ? "Signing Out..." : "Sign Out"}</span>}
        </button>
      </div>
    </aside>
  );
}

