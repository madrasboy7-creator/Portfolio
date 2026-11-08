"use client";

import React, { useState } from "react";
import { SocialLink } from "@/lib/db/types";
import { upsertSocialLinkAction, deleteSocialLinkAction } from "@/lib/actions/social-links";
import {
  Plus,
  Trash2,
  Edit,
  Share2,
  Github,
  Linkedin,
  Instagram,
  Facebook,
  Mail,
  ExternalLink,
  X,
  Eye,
  EyeOff,
} from "lucide-react";

export function SocialLinksManager({ initialLinks }: { initialLinks: SocialLink[] }) {
  const [links, setLinks] = useState<SocialLink[]>(initialLinks);
  const [editingLink, setEditingLink] = useState<Partial<SocialLink> | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleDelete(id: string, platform: string) {
    if (!confirm(`Delete link for "${platform}"?`)) return;
    const res = await deleteSocialLinkAction(id);
    if (res.success) {
      setLinks((prev) => prev.filter((l) => l.id !== id));
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editingLink) return;

    setLoading(true);
    try {
      const res = await upsertSocialLinkAction(editingLink);
      if (res.success && res.data) {
        if (editingLink.id) {
          setLinks((prev) => prev.map((l) => (l.id === res.data.id ? res.data : l)));
        } else {
          setLinks((prev) => [...prev, res.data]);
        }
        setEditingLink(null);
      }
    } finally {
      setLoading(false);
    }
  }

  const getIcon = (iconName: string) => {
    const lower = iconName.toLowerCase();
    if (lower.includes("github")) return <Github className="w-4 h-4" />;
    if (lower.includes("linkedin")) return <Linkedin className="w-4 h-4" />;
    if (lower.includes("instagram")) return <Instagram className="w-4 h-4" />;
    if (lower.includes("facebook")) return <Facebook className="w-4 h-4" />;
    if (lower.includes("mail")) return <Mail className="w-4 h-4" />;
    return <Share2 className="w-4 h-4" />;
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between p-4 rounded-2xl border border-border bg-card/60">
        <span className="text-xs font-mono text-muted">
          {links.length} social connection profiles configured
        </span>

        <button
          onClick={() =>
            setEditingLink({
              platform: "",
              url: "",
              icon: "Github",
              display_order: links.length + 1,
              is_visible: true,
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover"
        >
          <Plus className="w-4 h-4" />
          <span>Add Social Link</span>
        </button>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="divide-y divide-border">
          {links.map((link) => (
            <div
              key={link.id}
              className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-muted-background/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-muted-background border border-border flex items-center justify-center text-primary shrink-0">
                  {getIcon(link.icon || link.platform)}
                </div>
                <div>
                  <h4 className="font-bold text-sm text-foreground">
                    {link.platform}
                  </h4>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted hover:text-primary transition-colors truncate max-w-sm block"
                  >
                    {link.url}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setEditingLink(link)}
                  className="p-2 rounded-xl border border-border text-muted hover:text-primary hover:bg-muted-background"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(link.id, link.platform)}
                  className="p-2 rounded-xl border border-border text-muted hover:text-rose-500 hover:bg-muted-background"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editingLink && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setEditingLink(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground mb-4">
              {editingLink.id ? "Edit Social Link" : "Add Social Link"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Platform Name</label>
                <input
                  type="text"
                  required
                  value={editingLink.platform || ""}
                  onChange={(e) => setEditingLink({ ...editingLink, platform: e.target.value })}
                  placeholder="e.g. GitHub / LinkedIn / Instagram"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Profile URL</label>
                <input
                  type="url"
                  required
                  value={editingLink.url || ""}
                  onChange={(e) => setEditingLink({ ...editingLink, url: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Icon Identifier</label>
                  <select
                    value={editingLink.icon || "Github"}
                    onChange={(e) => setEditingLink({ ...editingLink, icon: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  >
                    <option value="Github">GitHub</option>
                    <option value="Linkedin">LinkedIn</option>
                    <option value="Instagram">Instagram</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Mail">Email</option>
                    <option value="Link">Generic Link</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Display Order</label>
                  <input
                    type="number"
                    value={editingLink.display_order ?? 0}
                    onChange={(e) => setEditingLink({ ...editingLink, display_order: parseInt(e.target.value) || 0 })}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingLink(null)}
                  className="px-4 py-2 rounded-xl border border-border text-xs font-semibold text-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

