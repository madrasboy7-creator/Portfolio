"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { updateSiteSettingsAction } from "@/lib/actions/settings";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Sliders,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react";

export function SettingsManager({ initialSettings }: { initialSettings: Record<string, any> }) {
  const router = useRouter();
  const [settings, setSettings] = useState<Record<string, any>>(initialSettings);
  const [activeTab, setActiveTab] = useState<"branding" | "hero" | "sections" | "seo">("branding");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleSave(tabKey: string) {
    if (loading) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await updateSiteSettingsAction(tabKey, settings[tabKey] || {});
      if (res.success) {
        setFeedback({ type: "success", text: `Saved ${tabKey} settings to Supabase!` });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Save failed." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error saving settings." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center gap-2.5 ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
              : "bg-rose-500/10 border border-rose-500/30 text-rose-400"
          }`}
        >
          {feedback.type === "success" ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-border pb-3">
        {[
          { key: "branding", name: "Branding & Identity", icon: Sparkles },
          { key: "hero", name: "Hero Section", icon: Sliders },
          { key: "sections", name: "Page Sections", icon: Layers },
          { key: "seo", name: "SEO & Meta", icon: Globe },
        ].map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => {
                setActiveTab(tab.key as any);
                setFeedback(null);
              }}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                activeTab === tab.key
                  ? "bg-primary text-primary-foreground"
                  : "text-muted hover:text-foreground hover:bg-muted-background"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Tab 1: Branding */}
      {activeTab === "branding" && (
        <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
          <h3 className="font-bold text-base text-foreground">Branding Configuration</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Site Name</label>
              <input
                type="text"
                value={settings.branding?.site_name || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    branding: { ...settings.branding, site_name: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Monogram Text</label>
              <input
                type="text"
                value={settings.branding?.logo_text || "RT"}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    branding: { ...settings.branding, logo_text: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-foreground">Tagline</label>
              <input
                type="text"
                value={settings.branding?.tagline || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    branding: { ...settings.branding, tagline: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-foreground">Footer Attribution Credit</label>
              <input
                type="text"
                value={settings.branding?.footer_credit || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    branding: { ...settings.branding, footer_credit: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <button
              onClick={() => handleSave("branding")}
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Save Branding</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: Hero */}
      {activeTab === "hero" && (
        <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
          <h3 className="font-bold text-base text-foreground">Hero Headline & CTAs</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Eyebrow Tag</label>
              <input
                type="text"
                value={settings.hero?.eyebrow || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, eyebrow: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Hero Title</label>
              <input
                type="text"
                value={settings.hero?.title || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, title: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5 sm:col-span-2">
              <label className="text-xs font-semibold text-foreground">Subtitle / Pitch</label>
              <textarea
                rows={3}
                value={settings.hero?.subtitle || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, subtitle: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Projects Button Label</label>
              <input
                type="text"
                value={settings.hero?.cta_projects_label || "View Projects"}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, cta_projects_label: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Resume Button Label</label>
              <input
                type="text"
                value={settings.hero?.cta_resume_label || "Download Resume"}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    hero: { ...settings.hero, cta_resume_label: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <button
              onClick={() => handleSave("hero")}
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Save Hero Settings</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: Sections */}
      {activeTab === "sections" && (
        <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
          <h3 className="font-bold text-base text-foreground">Section Visibility & Ordering</h3>

          <div className="space-y-3">
            {Object.entries(settings.sections || {}).map(([secKey, secVal]: [string, any]) => (
              <div
                key={secKey}
                className="p-4 rounded-xl border border-border bg-muted-background/30 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-bold text-xs capitalize text-foreground">
                    {secVal.title || secKey}
                  </h4>
                  <p className="text-[11px] text-muted">{secVal.subtitle || "Homepage section"}</p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id={`sec_${secKey}`}
                    checked={secVal.enabled ?? true}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        sections: {
                          ...settings.sections,
                          [secKey]: { ...secVal, enabled: e.target.checked },
                        },
                      })
                    }
                    className="rounded border-border text-primary"
                  />
                  <label htmlFor={`sec_${secKey}`} className="text-xs font-semibold text-foreground">
                    Enabled
                  </label>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <button
              onClick={() => handleSave("sections")}
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Save Sections</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 4: SEO */}
      {activeTab === "seo" && (
        <div className="p-6 rounded-2xl border border-border bg-card space-y-5">
          <h3 className="font-bold text-base text-foreground">Search Engine Optimization (SEO)</h3>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Meta Title</label>
              <input
                type="text"
                value={settings.seo?.meta_title || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo: { ...settings.seo, meta_title: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Meta Description</label>
              <textarea
                rows={3}
                value={settings.seo?.meta_description || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo: { ...settings.seo, meta_description: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-foreground">Meta Keywords</label>
              <input
                type="text"
                value={settings.seo?.keywords || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    seo: { ...settings.seo, keywords: e.target.value },
                  })
                }
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
              />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t border-border">
            <button
              onClick={() => handleSave("seo")}
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>Save SEO Metadata</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

