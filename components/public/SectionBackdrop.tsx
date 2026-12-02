import React from "react";

/**
 * Renders subtle abstract blue and lavender geometric background shapes
 * matching the clean light aesthetic of the redesigned sections.
 */
export function SectionBackdrop({ variant = "hero" }: { variant?: "hero" | "about" | "skills" }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Top-right sweeping soft blue/lavender gradient wave */}
      <div
        className={`absolute -top-24 -right-24 rounded-full blur-3xl opacity-70 dark:opacity-20 ${
          variant === "hero"
            ? "w-[460px] h-[460px] bg-gradient-to-br from-blue-200/70 via-sky-100/60 to-indigo-100/60"
            : variant === "about"
            ? "w-[420px] h-[420px] bg-gradient-to-bl from-indigo-100/70 via-blue-100/60 to-sky-100/50"
            : "w-[400px] h-[400px] bg-gradient-to-tr from-sky-100/70 via-blue-100/60 to-indigo-100/60"
        }`}
      />

      {/* Bottom-left subtle lavender/sky glow */}
      <div className="absolute -bottom-24 -left-24 w-[360px] h-[360px] rounded-full bg-gradient-to-tr from-blue-100/60 via-indigo-50/60 to-transparent blur-3xl opacity-80 dark:opacity-15" />

      {/* Crisp geometric corner accents matching the reference blue diagonal wedges */}
      <svg
        className="absolute top-0 right-0 w-44 h-44 sm:w-64 sm:h-64 text-blue-600/10 dark:text-sky-400/10"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M90 0H200V125C150 95 118 55 90 0Z" fill="currentColor" />
        <path d="M135 0H200V72C174 52 152 28 135 0Z" fill="#2563eb" fillOpacity="0.14" />
      </svg>

      <svg
        className="absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 text-blue-600/10 dark:text-sky-400/10"
        viewBox="0 0 200 200"
        fill="none"
      >
        <path d="M200 70V200H60C115 170 165 125 200 70Z" fill="currentColor" />
        <path d="M200 120V200H115C150 180 178 152 200 120Z" fill="#1d4ed8" fillOpacity="0.14" />
      </svg>
    </div>
  );
}
