"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const PORTFOLIO_TAB_ORDER: Record<string, number> = {
  "/": 0,
  "/about": 1,
  "/projects": 2,
  "/skills": 3,
  "/experience": 4,
  "/achievements": 5,
  "/resume": 6,
  "/contact": 7,
};

const NAV_DIR_KEY = "portfolio_nav_dir";

function getTabIndex(pathname: string): number {
  if (!pathname || pathname === "/") return 0;
  const baseSegment = "/" + pathname.split("/").filter(Boolean)[0].toLowerCase();
  return Object.prototype.hasOwnProperty.call(PORTFOLIO_TAB_ORDER, baseSegment)
    ? PORTFOLIO_TAB_ORDER[baseSegment]
    : -1;
}

function getDirectionalEnterClass(dir: string): string {
  if (dir === "forward") return "page-smooth-enter-forward";
  if (dir === "back") return "page-smooth-enter-back";
  return "page-smooth-enter";
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)
  );
}

function getOrCreateOverlay(id: string, className: string): HTMLElement | null {
  if (typeof document === "undefined") return null;
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("div");
    el.id = id;
    el.className = className;
    document.body.prepend(el);
  }
  return el;
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const safetyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applyEnterTransition = () => {
    const bar = getOrCreateOverlay("pageTransitionBar", "page-transition-bar");
    const veil = getOrCreateOverlay("pageTransitionVeil", "page-transition-veil");
    const target = containerRef.current;

    let dir = "";
    try {
      dir = sessionStorage.getItem(NAV_DIR_KEY) || "";
      sessionStorage.removeItem(NAV_DIR_KEY);
    } catch {}

    if (bar) bar.classList.remove("active");
    if (veil) veil.classList.remove("active");
    if (!target) return;

    target.classList.remove(
      "page-smooth-exit",
      "page-smooth-exit-forward",
      "page-smooth-exit-back",
      "page-smooth-enter",
      "page-smooth-enter-forward",
      "page-smooth-enter-back"
    );

    if (!prefersReducedMotion()) {
      void target.offsetWidth;
      target.classList.add(getDirectionalEnterClass(dir));
    }
  };

  // Trigger directional entrance & initialize .magnetic elements whenever pathname changes
  useEffect(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    applyEnterTransition();

    if (prefersReducedMotion()) return;

    const cleanups: Array<() => void> = [];
    document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
      const onMove = (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const deltaX = (e.clientX - rect.left - rect.width / 2) * 0.25;
        const deltaY = (e.clientY - rect.top - rect.height / 2) * 0.25;
        el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      };
      const onLeave = () => {
        el.style.transform = "translate(0px, 0px)";
        el.style.transition = "transform 0.4s ease";
        setTimeout(() => {
          el.style.transition = "";
        }, 400);
      };
      el.addEventListener("mousemove", onMove);
      el.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        el.removeEventListener("mousemove", onMove);
        el.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  // Intercept same-origin clicks & handle browser Back/Forward cache (pageshow)
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const targetEl = e.target as HTMLElement | null;
      const link = targetEl?.closest("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href");
      if (!href) return;

      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("javascript:") ||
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
        if (prefersReducedMotion()) return;

        e.preventDefault();
        e.stopPropagation();

        if (navTimerRef.current) {
          clearTimeout(navTimerRef.current);
          navTimerRef.current = null;
        }
        if (safetyTimerRef.current) {
          clearTimeout(safetyTimerRef.current);
          safetyTimerRef.current = null;
        }

        const curIdx = getTabIndex(window.location.pathname);
        const nextIdx = getTabIndex(destUrl.pathname);
        let dir = "";
        if (curIdx !== -1 && nextIdx !== -1 && curIdx !== nextIdx) {
          dir = nextIdx > curIdx ? "forward" : "back";
        }

        try {
          if (dir) sessionStorage.setItem(NAV_DIR_KEY, dir);
          else sessionStorage.removeItem(NAV_DIR_KEY);
        } catch {}

        const bar = getOrCreateOverlay("pageTransitionBar", "page-transition-bar");
        const veil = getOrCreateOverlay("pageTransitionVeil", "page-transition-veil");
        const container = containerRef.current;

        if (bar) bar.classList.add("active");
        if (veil) veil.classList.add("active");

        if (container) {
          container.classList.remove(
            "page-smooth-enter",
            "page-smooth-enter-forward",
            "page-smooth-enter-back"
          );
          const exitClass =
            dir === "forward"
              ? "page-smooth-exit-forward"
              : dir === "back"
              ? "page-smooth-exit-back"
              : "page-smooth-exit";
          container.classList.add(exitClass);
        }

        const nextTarget = destUrl.pathname + destUrl.search + destUrl.hash;
        navTimerRef.current = setTimeout(() => {
          router.push(nextTarget);
          // Safety reset if navigation is cancelled or doesn't swap pathname
          safetyTimerRef.current = setTimeout(() => {
            applyEnterTransition();
          }, 1500);
        }, 210);
      } catch {}
    };

    const handlePageShow = () => {
      applyEnterTransition();
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("pageshow", handlePageShow);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("pageshow", handlePageShow);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
    };
  }, [router]);

  return (
    <div ref={containerRef} className="page-smooth-enter">
      {children}
    </div>
  );
}
