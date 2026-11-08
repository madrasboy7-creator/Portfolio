"use client";

import React, { useState } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";
import { DevDomainSwitcher } from "@/components/public/DevDomainSwitcher";

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // If on /login or /admin/login, render without sidebar/header
  if (pathname === "/login" || pathname === "/admin/login") {
    return <>{children}</>;
  }

  // Derive title from pathname
  const getHeaderInfo = () => {
    const clean = pathname.replace(/^\/admin/, "");
    switch (clean) {
      case "/dashboard":
        return { title: "Dashboard Overview", subtitle: "Live Supabase Portfolio Telemetry" };
      case "/profile":
        return { title: "Profile Management", subtitle: "Personal brand, bio, and credentials" };
      case "/projects":
        return { title: "Projects Management", subtitle: "Curate professional & personal showcases" };
      case "/skills":
        return { title: "Technical Skills CMS", subtitle: "Manage categories and engineering competencies" };
      case "/experience":
        return { title: "Experience & Timeline", subtitle: "Internships and leadership milestones" };
      case "/education":
        return { title: "Education Management", subtitle: "Degrees, academic status, and institutions" };
      case "/achievements":
        return { title: "Achievements & Accolades", subtitle: "Martial arts titles and championships" };
      case "/resume":
        return { title: "Resume Versioning", subtitle: "Upload and publish active PDF resumes" };
      case "/messages":
        return { title: "Contact Inquiries", subtitle: "Review and respond to visitor messages" };
      case "/social-links":
        return { title: "Social Links Directory", subtitle: "Manage public profiles and connections" };
      case "/website-settings":
        return { title: "Central Website Settings", subtitle: "Configure hero, branding, sections, and SEO" };
      case "/activity-logs":
        return { title: "Admin Activity Audit Logs", subtitle: "Track administrative operations" };
      default:
        return { title: "Admin CMS Control", subtitle: "Thirukailash Portfolio Administration" };
    }
  };

  const { title, subtitle } = getHeaderInfo();

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      {/* Main Content Area */}
      <div
        className={`transition-all duration-300 flex flex-col min-h-screen ${
          collapsed ? "sm:pl-20" : "sm:pl-64"
        }`}
      >
        <AdminHeader
          title={title}
          subtitle={subtitle}
          onMobileMenuToggle={() => setMobileOpen(!mobileOpen)}
        />
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}

