"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Achievement } from "@/lib/db/types";
import { upsertAchievementAction, deleteAchievementAction } from "@/lib/actions/achievements";
import { uploadAssetAction } from "@/lib/actions/storage";
import {
  Plus,
  Trash2,
  Edit,
  Award,
  Calendar,
  Building2,
  X,
  Sparkles,
  Camera,
  Eye,
} from "lucide-react";

export function AchievementsManager({ initialAchievements }: { initialAchievements: Achievement[] }) {
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [editingAch, setEditingAch] = useState<Partial<Achievement> | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleDelete(id: string, title: string) {
    if (!confirm(`Delete achievement "${title}"?`)) return;
    const res = await deleteAchievementAction(id);
    if (res.success) {
      setAchievements((prev) => prev.filter((a) => a.id !== id));
    }
  }

  async function handleCertificateUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !editingAch) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "certificates");

    try {
      const res = await uploadAssetAction(formData);
      if (res.success && res.url) {
        setEditingAch({ ...editingAch, certificate_url: res.url });
      } else {
        alert(res.error || "Upload failed");
      }
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editingAch) return;

    setLoading(true);
    try {
      const res = await upsertAchievementAction(editingAch);
      if (res.success && res.data) {
        if (editingAch.id) {
          setAchievements((prev) => prev.map((a) => (a.id === res.data.id ? res.data : a)));
        } else {
          setAchievements((prev) => [...prev, res.data]);
        }
        setEditingAch(null);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 rounded-2xl border border-border bg-card/60">
        <span className="text-xs font-mono text-muted">
          {achievements.length} martial arts and competitive achievements
        </span>

        <button
          onClick={() =>
            setEditingAch({
              title: "",
              category: "Martial Arts",
              description: "",
              date: "2024",
              organization: "International Shorin-Ryu Karate Federation",
              certificate_url: null,
              is_featured: true,
              display_order: achievements.length + 1,
              is_visible: true,
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover"
        >
          <Plus className="w-4 h-4" />
          <span>Add Achievement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            className="p-6 rounded-2xl border border-border bg-card space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {ach.category}
                </span>
                <span className="text-xs font-mono text-muted flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {ach.date}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Award className="w-5 h-5 text-amber-400 shrink-0" />
                  <span>{ach.title}</span>
                </h3>
                <p className="text-xs font-medium text-primary mt-1">
                  {ach.organization}
                </p>
              </div>

              <p className="text-xs text-muted leading-relaxed line-clamp-3">
                {ach.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className="text-[11px] font-mono text-muted">
                {ach.certificate_url ? "Certificate attached" : "No file attached"}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setEditingAch(ach)}
                  className="p-2 rounded-xl border border-border text-muted hover:text-primary"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(ach.id, ach.title)}
                  className="p-2 rounded-xl border border-border text-muted hover:text-rose-500"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingAch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl my-8">
            <button
              onClick={() => setEditingAch(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground mb-4">
              {editingAch.id ? "Edit Achievement" : "Add Achievement"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              {/* Certificate Image Area */}
              <div className="p-4 rounded-xl border border-border bg-muted-background/40 flex items-center gap-4">
                <div className="relative w-20 h-16 rounded-lg bg-slate-900 overflow-hidden border border-border shrink-0">
                  {editingAch.certificate_url ? (
                    <Image
                      src={editingAch.certificate_url}
                      alt="Certificate"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-muted font-mono">
                      No Cert
                    </div>
                  )}
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-foreground block">
                    Certificate / Award Photograph
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-semibold cursor-pointer hover:bg-muted-background">
                    <Camera className="w-3.5 h-3.5 text-primary" />
                    <span>{uploading ? "Uploading..." : "Upload Certificate"}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCertificateUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Achievement Title</label>
                <input
                  type="text"
                  required
                  value={editingAch.title || ""}
                  onChange={(e) => setEditingAch({ ...editingAch, title: e.target.value })}
                  placeholder="e.g. 1st Dan Black Belt – International Shorin-Ryu Karate"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Category</label>
                  <input
                    type="text"
                    required
                    value={editingAch.category || "Martial Arts"}
                    onChange={(e) => setEditingAch({ ...editingAch, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Date / Period</label>
                  <input
                    type="text"
                    required
                    value={editingAch.date || ""}
                    onChange={(e) => setEditingAch({ ...editingAch, date: e.target.value })}
                    placeholder="e.g. 2024"
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Conferring Organization</label>
                <input
                  type="text"
                  required
                  value={editingAch.organization || ""}
                  onChange={(e) => setEditingAch({ ...editingAch, organization: e.target.value })}
                  placeholder="e.g. International Shorin-Ryu Karate Federation"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Description & Context</label>
                <textarea
                  rows={3}
                  required
                  value={editingAch.description || ""}
                  onChange={(e) => setEditingAch({ ...editingAch, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_featured_ach"
                  checked={editingAch.is_featured || false}
                  onChange={(e) => setEditingAch({ ...editingAch, is_featured: e.target.checked })}
                  className="rounded border-border text-primary"
                />
                <label htmlFor="is_featured_ach" className="text-xs font-semibold text-foreground">
                  Highlight as Featured on Public Homepage
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingAch(null)}
                  className="px-4 py-2 rounded-xl border border-border text-xs font-semibold text-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Save Achievement"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

