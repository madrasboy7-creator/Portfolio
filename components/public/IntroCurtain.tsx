"use client";

import React, { useEffect, useState } from "react";

const INTRO_SESSION_KEY = "site_intro_completed";

export function IntroCurtain({
  brandName = "R.N. Thirukailash",
  tagline = "Discipline Beyond Code",
}: {
  brandName?: string;
  tagline?: string;
}) {
  const [exiting, setExiting] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    try {
      const alreadyPlayed =
        sessionStorage.getItem(INTRO_SESSION_KEY) === "true" ||
        document.documentElement.classList.contains("intro-done");
      const reducedMotion = Boolean(
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      );

      if (alreadyPlayed || reducedMotion) {
        sessionStorage.setItem(INTRO_SESSION_KEY, "true");
        document.documentElement.classList.add("intro-done");
        setHidden(true);
        return;
      }

      // Hold brief brand & tagline reveal, then slide curtain up
      const exitTimer = setTimeout(() => {
        setExiting(true);
      }, 1250);

      const finishTimer = setTimeout(() => {
        try {
          sessionStorage.setItem(INTRO_SESSION_KEY, "true");
        } catch {}
        document.documentElement.classList.add("intro-done");
        setHidden(true);
      }, 2100);

      return () => {
        clearTimeout(exitTimer);
        clearTimeout(finishTimer);
      };
    } catch {
      setHidden(true);
    }
  }, []);

  if (hidden) return null;

  const nameParts = brandName.trim().split(/\s+/);
  const firstPart = nameParts.length > 1 ? nameParts.slice(0, -1).join(" ") : "";
  const lastPart = nameParts[nameParts.length - 1] || brandName;

  return (
    <div
      id="loadingScreen"
      className={`loading-screen ${exiting ? "curtain-exit" : ""}`}
      aria-hidden="true"
    >
      <div className="loading-brand">
        <div className="loading-brand-inner">
          {firstPart && <span>{firstPart}</span>}
          <span className="accent">{lastPart}</span>
        </div>
      </div>
      <div className="loading-tagline">{tagline}</div>
    </div>
  );
}
