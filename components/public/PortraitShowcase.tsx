import React from "react";
import Image from "next/image";

interface PortraitShowcaseProps {
  avatarUrl: string | null;
  fullName: string;
  subtitle?: string;
  variant?: "hero" | "about";
}

/**
 * Displays the portfolio portrait in a cutout-inspired presentation over
 * soft layered blue abstract shapes, matching the reference Home & About Me layouts.
 */
export function PortraitShowcase({
  avatarUrl,
  fullName,
  subtitle,
  variant = "hero",
}: PortraitShowcaseProps) {
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[420px] flex items-center justify-center">
      {/* Soft lavender/blue halo behind */}
      <div
        className="absolute inset-4 rounded-[44%_56%_48%_52%/52%_44%_56%_48%] bg-gradient-to-tr from-blue-200/70 via-sky-100/80 to-indigo-100/70 dark:from-blue-900/30 dark:via-sky-900/20 dark:to-indigo-900/30 blur-xl"
        aria-hidden="true"
      />

      {/* Primary organic blue abstract backdrop shape */}
      <div
        className={`relative w-full aspect-[4/4.3] flex items-end justify-center overflow-hidden ${
          variant === "hero"
            ? "rounded-[38%_62%_56%_44%/42%_42%_58%_58%]"
            : "rounded-[54%_46%_42%_58%/46%_54%_46%_54%]"
        } bg-gradient-to-br from-[#dbeafe] via-[#93c5fd]/70 to-[#2563eb]/85 dark:from-slate-800 dark:via-blue-950 dark:to-sky-900 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.28)] border border-white/70 dark:border-slate-700/60`}
      >
        {/* Inner abstract blue accent arc */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 400 430"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M270 10C345 45 395 130 390 245C385 350 315 415 215 425C145 432 85 405 45 355C105 335 160 285 185 210C210 135 205 60 270 10Z"
            fill="url(#portraitBlueShape)"
            fillOpacity="0.45"
          />
          <defs>
            <linearGradient id="portraitBlueShape" x1="80" y1="20" x2="380" y2="410" gradientUnits="userSpaceOnUse">
              <stop stopColor="#60a5fa" />
              <stop offset="1" stopColor="#1d4ed8" />
            </linearGradient>
          </defs>
        </svg>

        {avatarUrl ? (
          <div className="relative w-full h-full">
            <Image
              src={avatarUrl}
              alt={fullName}
              fill
              className="object-cover object-top"
              sizes="(max-width: 768px) 320px, 420px"
              priority={variant === "hero"}
            />
          </div>
        ) : (
          <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border border-blue-200/80 dark:border-slate-700 shadow-xl flex items-center justify-center mb-5">
              <span className="font-mono font-black text-4xl sm:text-5xl tracking-tighter bg-gradient-to-br from-[#1d4ed8] to-[#0ea5e9] bg-clip-text text-transparent">
                RT
              </span>
            </div>
            <h3 className="font-extrabold text-[#0f2347] dark:text-white text-lg sm:text-xl tracking-tight">
              {fullName}
            </h3>
            {subtitle && (
              <p className="text-xs sm:text-sm font-medium text-[#1d4ed8] dark:text-sky-300 mt-1 max-w-[230px]">
                {subtitle}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
