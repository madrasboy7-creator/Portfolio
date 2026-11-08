"use client";

import React, { useState, useEffect } from "react";
import { Shield, ExternalLink, Globe } from "lucide-react";

export function DevDomainSwitcher() {
  const [isDev, setIsDev] = useState(false);
  const [isAdminHost, setIsAdminHost] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isLocal =
        window.location.hostname === "localhost" ||
        window.location.hostname.endsWith(".localhost") ||
        window.location.hostname === "127.0.0.1";
      setIsDev(isLocal);
      setIsAdminHost(window.location.hostname.startsWith("admin."));
    }
  }, []);

  if (!isDev) return null;

  const currentPort = typeof window !== "undefined" ? window.location.port : "3000";
  const portStr = currentPort ? `:${currentPort}` : "";

  const adminUrl = `http://admin.localhost${portStr}/login`;
  const publicUrl = `http://localhost${portStr}/`;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex items-center gap-2 p-1.5 rounded-full border border-border bg-card/90 backdrop-blur-md shadow-2xl text-[11px] font-mono">
      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold">
        LOCAL DEV
      </span>

      {isAdminHost ? (
        <a
          href={publicUrl}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary-hover transition-colors"
        >
          <Globe className="w-3.5 h-3.5" />
          <span>Switch to Public Portfolio</span>
        </a>
      ) : (
        <a
          href={adminUrl}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-emerald-500/30 text-emerald-400 font-semibold hover:bg-slate-800 transition-colors"
        >
          <Shield className="w-3.5 h-3.5" />
          <span>Switch to Admin CMS</span>
        </a>
      )}
    </div>
  );
}

