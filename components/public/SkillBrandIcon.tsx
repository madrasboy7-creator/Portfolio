import React from "react";
import {
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

interface SkillBrandIconProps {
  name: string;
  icon?: string | null;
  className?: string;
}

/**
 * Renders genuine technology SVG logos for known portfolio skills,
 * with a clean icon fallback for newly added skills from the Admin CMS.
 */
export function SkillBrandIcon({ name, icon, className = "w-8 h-8" }: SkillBrandIconProps) {
  const n = `${name} ${icon || ""}`.toLowerCase();

  if (n.includes("react")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.2" fill="#0ea5e9" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#0ea5e9" strokeWidth="1.5" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#0ea5e9"
          strokeWidth="1.5"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#0ea5e9"
          strokeWidth="1.5"
          transform="rotate(120 12 12)"
        />
      </svg>
    );
  }

  if (n.includes("next")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill="#0f172a" />
        <path
          d="M8.5 16.2V7.8L16.5 18.2"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M15.5 7.8V12.8" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (n.includes("typescript")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#2563eb" />
        <path
          d="M6.5 11.2H12.3M9.4 11.2V18M18.2 12.1C17.6 11.4 16.8 11.1 15.9 11.1C14.5 11.1 13.6 11.8 13.6 12.9C13.6 14.1 14.6 14.5 16 14.9C17.4 15.3 18.2 15.7 18.2 16.8C18.2 17.8 17.2 18.4 15.8 18.4C14.6 18.4 13.8 18 13.1 17.3"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (n.includes("javascript") || n === "js") {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#facc15" />
        <path
          d="M11 11.2V16.6C11 17.7 10.3 18.4 9.2 18.4C8.4 18.4 7.8 18 7.4 17.3M18.2 12C17.7 11.4 17 11.1 16.1 11.1C14.9 11.1 14.1 11.8 14.1 12.8C14.1 13.9 15 14.3 16.2 14.7C17.5 15.1 18.3 15.5 18.3 16.6C18.3 17.7 17.4 18.4 16 18.4C14.8 18.4 14 17.9 13.4 17.1"
          stroke="#0f172a"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (n.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12 6C9.33 6 7.67 7.33 7 10C8 8.67 9.17 8.17 10.5 8.5C11.26 8.69 11.81 9.24 12.41 9.85C13.39 10.84 14.52 12 17 12C19.67 12 21.33 10.67 22 8C21 9.33 19.83 9.83 18.5 9.5C17.74 9.31 17.19 8.76 16.59 8.15C15.61 7.16 14.48 6 12 6ZM7 12C4.33 12 2.67 13.33 2 16C3 14.67 4.17 14.17 5.5 14.5C6.26 14.69 6.81 15.24 7.41 15.85C8.39 16.84 9.52 18 12 18C14.67 18 16.33 16.67 17 14C16 15.33 14.83 15.83 13.5 15.5C12.74 15.31 12.19 14.76 11.59 14.15C10.61 13.16 9.48 12 7 12Z"
          fill="#06b6d4"
        />
      </svg>
    );
  }

  if (n.includes("html") || n.includes("css")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M4 3L5.5 19.2L12 21L18.5 19.2L20 3H4Z" fill="#ea580c" />
        <path d="M12 4.4V19.6L17.3 18.1L18.5 4.4H12Z" fill="#f97316" />
        <path
          d="M7.6 7.5H16.4L16.1 10.2H9.9L10.1 12.5H15.9L15.4 16.8L12 17.8L8.6 16.8L8.4 14.3"
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (n.includes("framer")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M5 3H19V10H12L5 3Z" fill="#6366f1" />
        <path d="M5 10H12L19 17H5V10Z" fill="#3b82f6" />
        <path d="M5 17H12V22L5 17Z" fill="#0ea5e9" />
      </svg>
    );
  }

  if (n.includes("node")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
          fill="#16a34a"
        />
        <path
          d="M9.5 15V9L14.5 15V9"
          stroke="#ffffff"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (n.includes("express")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#1e293b" />
        <path
          d="M6.5 9.5H11M6.5 12H10.5M6.5 14.5H11M13 9.5L17.5 14.5M17.5 9.5L13 14.5"
          stroke="#ffffff"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (n.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <ellipse cx="12" cy="7" rx="7" ry="3.2" fill="#2563eb" />
        <path
          d="M5 7V12C5 13.8 8.1 15.2 12 15.2C15.9 15.2 19 13.8 19 12V7"
          stroke="#1d4ed8"
          strokeWidth="1.8"
          fill="#3b82f6"
        />
        <path
          d="M5 12V17C5 18.8 8.1 20.2 12 20.2C15.9 20.2 19 18.8 19 17V12"
          stroke="#1d4ed8"
          strokeWidth="1.8"
          fill="#60a5fa"
        />
      </svg>
    );
  }

  if (n.includes("supabase")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M13.3 21.1C12.7 21.8 11.5 21.4 11.5 20.4V13.5H5.8C4.8 13.5 4.3 12.3 5 11.6L11.7 3.1C12.3 2.4 13.5 2.8 13.5 3.8V10.5H19.2C20.2 10.5 20.7 11.7 20 12.4L13.3 21.1Z"
          fill="#10b981"
        />
      </svg>
    );
  }

  if (n.includes("python")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M12 3C9.2 3 9.4 4.2 9.4 4.2V6.4H12.2V7.2H7.1C7.1 7.2 4.5 6.9 4.5 10.8C4.5 14.7 6.8 14.5 6.8 14.5H8.2V12.6C8.2 12.6 8.1 10.3 10.4 10.3H14C14 10.3 16.1 10.3 16.1 8.2V5.2C16.1 5.2 16.4 3 12 3Z"
          fill="#2563eb"
        />
        <path
          d="M12 21C14.8 21 14.6 19.8 14.6 19.8V17.6H11.8V16.8H16.9C16.9 16.8 19.5 17.1 19.5 13.2C19.5 9.3 17.2 9.5 17.2 9.5H15.8V11.4C15.8 11.4 15.9 13.7 13.6 13.7H10C10 13.7 7.9 13.7 7.9 15.8V18.8C7.9 18.8 7.6 21 12 21Z"
          fill="#eab308"
        />
        <circle cx="10.4" cy="5.1" r="0.8" fill="#ffffff" />
        <circle cx="13.6" cy="18.9" r="0.8" fill="#ffffff" />
      </svg>
    );
  }

  if (n.includes("git")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path
          d="M21.2 11.1L12.9 2.8C12.4 2.3 11.6 2.3 11.1 2.8L9.3 4.6L11.5 6.8C12 6.6 12.6 6.7 13.1 7.1C13.5 7.5 13.6 8.2 13.4 8.7L15.5 10.8C16 10.6 16.7 10.7 17.1 11.1C17.8 11.8 17.8 12.9 17.1 13.6C16.4 14.3 15.3 14.3 14.6 13.6C14.2 13.2 14.1 12.5 14.3 11.9L12.4 10V15.3C12.9 15.6 13.2 16.1 13.2 16.7C13.2 17.7 12.4 18.5 11.4 18.5C10.4 18.5 9.6 17.7 9.6 16.7C9.6 16.1 9.9 15.5 10.5 15.2V9.8C9.9 9.5 9.6 8.9 9.6 8.3C9.6 8 9.7 7.7 9.8 7.5L7.7 5.4L2.8 10.3C2.3 10.8 2.3 11.6 2.8 12.1L11.1 20.4C11.6 20.9 12.4 20.9 12.9 20.4L21.2 12.1C21.7 11.6 21.7 10.8 21.2 11.1Z"
          fill="#f05032"
        />
      </svg>
    );
  }

  if (n.includes("figma")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M9 3H12V9H9C7.3 9 6 7.7 6 6C6 4.3 7.3 3 9 3Z" fill="#f24e1e" />
        <path d="M12 3H15C16.7 3 18 4.3 18 6C18 7.7 16.7 9 15 9H12V3Z" fill="#ff7262" />
        <path d="M12 12C12 10.3 13.3 9 15 9C16.7 9 18 10.3 18 12C18 13.7 16.7 15 15 15C13.3 15 12 13.7 12 12Z" fill="#1abcfe" />
        <path d="M6 12C6 10.3 7.3 9 9 9H12V15H9C7.3 15 6 13.7 6 12Z" fill="#a259ff" />
        <path d="M6 18C6 16.3 7.3 15 9 15H12V18C12 19.7 10.7 21 9 21C7.3 21 6 19.7 6 18Z" fill="#0acf83" />
      </svg>
    );
  }

  if (n.includes("vs code") || n.includes("vscode")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M17.5 2.5L21 4.2V19.8L17.5 21.5L9.2 13.8L5.2 16.8L3 15.6V8.4L5.2 7.2L9.2 10.2L17.5 2.5Z" fill="#007acc" />
        <path d="M17.5 7.4L12.1 12L17.5 16.6V7.4Z" fill="#ffffff" />
      </svg>
    );
  }

  if (n.includes("postman")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#ff6c37" />
        <path d="M8.5 14.5L15.5 7.5M15.5 7.5H11M15.5 7.5V12" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes("render") || n.includes("cloud")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="#0f172a" />
        <circle cx="15" cy="9" r="3" fill="#46e3b7" />
        <path d="M7 17C7 13.5 9.5 11.5 12 11.5V17H7Z" fill="#ffffff" />
      </svg>
    );
  }

  if (n.includes("flutter")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <path d="M14.3 3L5.3 12L8.1 14.8L19.9 3H14.3Z" fill="#42a5f5" />
        <path d="M14.3 11.3L9.5 16.1L14.3 21H19.9L15.1 16.1L19.9 11.3H14.3Z" fill="#0d47a1" />
      </svg>
    );
  }

  if (n.includes("mysql") || n.includes("sql") || n.includes("database")) {
    return <Database className={`${className} text-blue-600`} />;
  }

  if (n.includes("api") || n.includes("rest") || n.includes("auth")) {
    return <Server className={`${className} text-sky-600`} />;
  }

  if (n.includes("design") || n.includes("ui")) {
    return <Layers className={`${className} text-indigo-500`} />;
  }

  if (n.includes("web") || n.includes("globe")) {
    return <Globe className={`${className} text-blue-500`} />;
  }

  if (n.includes("tool")) {
    return <Wrench className={`${className} text-slate-600`} />;
  }

  if (n.includes("terminal") || n.includes("cli")) {
    return <Terminal className={`${className} text-slate-700`} />;
  }

  if (n.includes("motion") || n.includes("ai")) {
    return <Sparkles className={`${className} text-indigo-500`} />;
  }

  return <Code2 className={`${className} text-blue-600`} />;
}
