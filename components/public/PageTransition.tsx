"use client";

import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

const FALLBACK_TAB_ORDER: Record<string, number> = {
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

function normalizeBaseRoute(urlOrPath: string): string {
  try {
    const u = new URL(urlOrPath, window.location.href);
    const segments = u.pathname.split("/").filter(Boolean);
    return segments.length === 0 ? "/" : "/" + segments[0].toLowerCase();
  } catch {
    return "/";
  }
}

function getNavTabOrder(): Record<string, number> {
  if (typeof document === "undefined") return FALLBACK_TAB_ORDER;
  const links = Array.from(
    document.querySelectorAll<HTMLAnchorElement>("#navLinks a[href]")
  );
  if (links.length === 0) return FALLBACK_TAB_ORDER;

  const order: Record<string, number> = {};
  links.forEach((a, idx) => {
    order[normalizeBaseRoute(a.href)] = idx;
  });
  return order;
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
  const isTransitioningRef = useRef(false);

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
    isTransitioningRef.current = false;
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

  // Trigger directional entrance, magnetic physics, & scroll reveals on route change
  useEffect(() => {
    if (safetyTimerRef.current) {
      clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }

    applyEnterTransition();

    const reduced = prefersReducedMotion();

    // 1. Scroll-triggered reveals (.reveal-up and .stagger-grid)
    const revealEls = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal-up, .stagger-grid")
    );
    let observer: IntersectionObserver | null = null;

    if (reduced || typeof IntersectionObserver === "undefined") {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    } else if (revealEls.length > 0) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            if (el.classList.contains("stagger-grid")) {
              Array.from(el.children).forEach((child, idx) => {
                (child as HTMLElement).style.transitionDelay = `${idx * 90}ms`;
              });
            }
            el.classList.add("is-revealed");
            observer?.unobserve(el);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      revealEls.forEach((el) => {
        el.classList.remove("is-revealed");
        observer!.observe(el);
      });
    }

    // 2. Magnetic hover physics (.magnetic)
    if (!reduced) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
        if (el.dataset.magneticBound === "1") return;
        el.dataset.magneticBound = "1";
        el.addEventListener("mousemove", (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const deltaX = (e.clientX - rect.left - rect.width / 2) * 0.25;
          const deltaY = (e.clientY - rect.top - rect.height / 2) * 0.25;
          el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
        });
        el.addEventListener("mouseleave", () => {
          el.style.transform = "translate(0px, 0px)";
          el.style.transition = "transform 0.4s ease";
          setTimeout(() => {
            el.style.transition = "";
          }, 400);
        });
      });
    }

    return () => {
      observer?.disconnect();
    };
  }, [pathname]);

  // Intercept same-origin clicks & handle browser Back/Forward cache (pageshow)
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (isTransitioningRef.current) return;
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

        isTransitioningRef.current = true;

        if (navTimerRef.current) {
          clearTimeout(navTimerRef.current);
          navTimerRef.current = null;
        }
        if (safetyTimerRef.current) {
          clearTimeout(safetyTimerRef.current);
          safetyTimerRef.current = null;
        }

        const tabOrder = getNavTabOrder();
        const curIdx = tabOrder[normalizeBaseRoute(window.location.href)] ?? -1;
        const nextIdx = tabOrder[normalizeBaseRoute(destUrl.href)] ?? -1;
        let dir = "";
        if (curIdx !== -1 && nextIdx !== -1 && curIdx !== nextIdx) {
          dir = nextIdx > curIdx ? "forward" : "back";
        }

        try {
          if (dir) sessionStorage.setItem(NAV_DIR_KEY, dir);
          else sessionStorage.removeItem(NAV_DIR_KEY);
        } catch {}

        const nextTarget = destUrl.pathname + destUrl.search + destUrl.hash;
        router.prefetch(nextTarget);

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

        navTimerRef.current = setTimeout(() => {
          router.push(nextTarget);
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
