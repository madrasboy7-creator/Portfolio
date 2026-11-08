import React from "react";
import Link from "next/link";

interface RTLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function RTLogo({ className = "", size = "md", href = "/" }: RTLogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8 text-xs",
    md: "w-10 h-10 text-sm",
    lg: "w-14 h-14 text-lg",
  };

  const logoContent = (
    <div
      className={`relative inline-flex items-center justify-center font-bold tracking-tight rounded-xl bg-gradient-to-br from-sky-500 via-cyan-600 to-emerald-500 p-[1.5px] shadow-sm transition-transform hover:scale-105 ${className}`}
    >
      <div
        className={`${sizeClasses[size]} flex items-center justify-center rounded-[10px] bg-slate-950/90 dark:bg-slate-950 text-white font-mono font-black select-none border border-white/10`}
      >
        <span className="text-sky-400">R</span>
        <span className="text-emerald-400 -ml-[1px]">T</span>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-xl">
        {logoContent}
        <span className="font-semibold text-foreground tracking-tight text-base group-hover:text-primary transition-colors hidden sm:inline-block">
          Thirukailash<span className="text-sky-500">.</span>
        </span>
      </Link>
    );
  }

  return logoContent;
}

