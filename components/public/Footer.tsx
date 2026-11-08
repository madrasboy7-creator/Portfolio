import React from "react";
import Link from "next/link";
import { RTLogo } from "@/components/ui/RTLogo";
import { SocialLink } from "@/lib/db/types";
import {
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  ArrowUpRight,
  MapPin,
  ShieldCheck,
  Code2,
} from "lucide-react";

interface FooterProps {
  socialLinks?: SocialLink[];
  tagline?: string;
  brandStatement?: string;
}

export function Footer({
  socialLinks = [],
  tagline = "Discipline Beyond Code",
  brandStatement = "Engineered with precision, resilient architectures, and martial discipline.",
}: FooterProps) {
  const getIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes("github")) return <Github className="w-4 h-4" />;
    if (lower.includes("linkedin")) return <Linkedin className="w-4 h-4" />;
    if (lower.includes("instagram")) return <Instagram className="w-4 h-4" />;
    if (lower.includes("facebook")) return <Facebook className="w-4 h-4" />;
    if (lower.includes("mail") || lower.includes("email")) return <Mail className="w-4 h-4" />;
    return <ArrowUpRight className="w-4 h-4" />;
  };

  return (
    <footer className="border-t border-border bg-card/40 backdrop-blur-md pt-16 pb-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-border">
          {/* Col 1: Brand & Philosophy */}
          <div className="md:col-span-2 space-y-4">
            <RTLogo href="/" size="md" />
            <p className="text-sm text-muted max-w-md leading-relaxed">
              {brandStatement}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{tagline}</span>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/projects" className="text-foreground/75 hover:text-primary transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/skills" className="text-foreground/75 hover:text-primary transition-colors">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="/experience" className="text-foreground/75 hover:text-primary transition-colors">
                  Experience & Leadership
                </Link>
              </li>
              <li>
                <Link href="/achievements" className="text-foreground/75 hover:text-primary transition-colors">
                  Achievements
                </Link>
              </li>
              <li>
                <Link href="/resume" className="text-foreground/75 hover:text-primary transition-colors">
                  Resume
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Location & Connect */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted">
              Connect
            </h4>
            <div className="flex items-center gap-2 text-sm text-foreground/80">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>Chennai, Tamil Nadu, India</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-foreground/80">
              <Mail className="w-4 h-4 text-emerald-500 shrink-0" />
              <a href="mailto:thirukailashdevil@gmail.com" className="hover:text-primary transition-colors">
                thirukailashdevil@gmail.com
              </a>
            </div>

            {/* Social Link Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {socialLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-border bg-card hover:bg-muted-background hover:text-primary hover:border-primary/40 transition-all text-muted"
                  aria-label={link.platform}
                  title={link.platform}
                >
                  {getIcon(link.icon || link.platform)}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>© {new Date().getFullYear()} R.N. Thirukailash. All rights reserved.</p>
          <div className="flex items-center gap-2 font-mono">
            <Code2 className="w-3.5 h-3.5 text-primary" />
            <span>Next.js App Router • Supabase Cloud</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

