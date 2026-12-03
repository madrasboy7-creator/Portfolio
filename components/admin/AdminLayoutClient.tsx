"use client";

import React, { useState, useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AdminSidebar } from "./AdminSidebar";
import { AdminHeader } from "./AdminHeader";

export function AdminLayoutClient({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const switchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const barTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isLoginRoute = pathname === "/login" || pathname === "/admin/login";

  const getAdminTabBar = () => {
    if (typeof document === "undefined") return null;
    let bar = document.getElementById("adminTabTransitionBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "adminTabTransitionBar";
      bar.className = "admin-tab-bar";
      document.body.prepend(bar);
    }
    return bar;
  };

  // Trigger panel slide-up enter transition whenever admin pathname changes
  useEffect(() => {
    if (isLoginRoute) return;
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    const panel = panelRef.current;
    const bar = getAdminTabBar();
    const prefersReduced = Boolean(
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    );

    if (panel) {
      panel.classList.remove("admin-panel-leaving", "admin-panel-active");
      if (!prefersReduced) {
        void panel.offsetWidth;
        panel.classList.add("admin-panel-active");
      }
    }

    if (bar) {
      barTimerRef.current = setTimeout(() => {
        bar.classList.remove("active");
      }, 180);
    }

    return () => {
      if (barTimerRef.current) clearTimeout(barTimerRef.current);
    };
  }, [pathname, isLoginRoute]);

  // Intercept internal admin tab clicks to play .admin-tab-bar + .admin-panel-leaving
  useEffect(() => {
    if (isLoginRoute) return;

    const handleClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const link = targetEl?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        link.hasAttribute("download") ||
        link.getAttribute("target") === "_blank" ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      try {
        const destUrl = new URL(link.href, window.location.href);
        if (destUrl.origin !== window.location.origin) return;
        if (
          destUrl.pathname === window.location.pathname &&
          destUrl.search === window.location.search
        ) {
          return;
        }

        const prefersReduced = Boolean(
          window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        );
        if (prefersReduced) return;

        e.preventDefault();
        e.stopPropagation();

        if (switchTimerRef.current) {
          clearTimeout(switchTimerRef.current);
          switchTimerRef.current = null;
        }

        const bar = getAdminTabBar();
        const panel = panelRef.current;
        if (bar) bar.classList.add("active");
        if (panel) {
          panel.classList.remove("admin-panel-active");
          panel.classList.add("admin-panel-leaving");
        }

        const nextTarget = destUrl.pathname + destUrl.search + destUrl.hash;
        switchTimerRef.current = setTimeout(() => {
          router.push(nextTarget);
          safetyTimerRef.current = setTimeout(() => {
            if (bar) bar.classList.remove("active");
            if (panel) {
              panel.classList.remove("admin-panel-leaving");
              panel.classList.add("admin-panel-active");
            }
          }, 1500);
        }, 150);
      } catch {}
    };

    document.addEventListener("click", handleClick, true);
    return () => {
      document.removeEventListener("click", handleClick, true);
      if (switchTimerRef.current) clearTimeout(switchTimerRef.current);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [router, isLoginRoute]);

  // If on /login or /admin/login, render without sidebar/header
  if (isLoginRoute) {
    return <>{children}</>;
  }

  // Derive title from pathname
  const getHeaderInfo = () => {
    const clean = pathname.replace(/^\/admin/, "");
    switch (clean) {
      case "/dashboard":
        return {
          title: "Dashboard Overview",
          subtitle: "Live Supabase Portfolio Telemetry",
        };
      case "/profile":
        return {
          title: "Profile Management",
          subtitle: "Personal brand, bio, and credentials",
        };
      case "/projects":
        return {
          title: "Projects Management",
          subtitle: "Curate professional & personal showcases",
        };
      case "/skills":
        return {
          title: "Technical Skills CMS",
          subtitle: "Manage categories and engineering competencies",
        };
      case "/experience":
        return {
          title: "Experience & Timeline",
          subtitle: "Internships and leadership milestones",
        };
      case "/education":
        return {
          title: "Education Management",
          subtitle: "Degrees, academic status, and institutions",
        };
      case "/achievements":
        return {
          title: "Achievements & Accolades",
          subtitle: "Martial arts titles and championships",
        };
      case "/resume":
        return {
          title: "Resume Versioning",
          subtitle: "Upload and publish active PDF resumes",
        };
      case "/messages":
        return {
          title: "Contact Inquiries",
          subtitle: "Review and respond to visitor messages",
        };
      case "/social-links":
        return {
          title: "Social Links Directory",
          subtitle: "Manage public profiles and connections",
        };
      case "/website-settings":
        return {
          title: "Central Website Settings",
          subtitle: "Configure hero, branding, sections, and SEO",
        };
      case "/activity-logs":
        return {
          title: "Admin Activity Audit Logs",
          subtitle: "Track administrative operations",
        };
      default:
        return {
          title: "Admin CMS Control",
          subtitle: "Thirukailash Portfolio Administration",
        };
    }
  };

  const { title, subtitle } = getHeaderInfo();

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <AdminSidebar collapsed={collapsed} setCollapsed={setCollapsed} />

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
          <div ref={panelRef} className="admin-panel-active">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
