"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Profile } from "@/lib/db/types";
import { updateProfileAction } from "@/lib/actions/profile";
import { uploadAssetAction } from "@/lib/actions/storage";
import {
  Save,
  Upload,
  User,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Camera,
} from "lucide-react";

export function ProfileEditor({ initialProfile }: { initialProfile: Profile }) {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setFeedback(null);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "avatars");

    try {
      const res = await uploadAssetAction(formData);
      if (res.success && res.url) {
        setProfile((prev) => ({ ...prev, avatar_url: res.url }));
        setFeedback({ type: "success", text: "Avatar uploaded. Click Save Changes to apply." });
      } else {
        setFeedback({ type: "error", text: res.error || "Failed to upload avatar." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error uploading avatar." });
    } finally {
      setUploading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setFeedback(null);

    try {
      const res = await updateProfileAction(profile);
      if (res.success) {
        setFeedback({ type: "success", text: "Profile updated successfully! Live website refreshed." });
      } else {
        setFeedback({ type: "error", text: res.error || "Failed to update profile." });
      }
    } catch {
      setFeedback({ type: "error", text: "An error occurred while saving." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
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

      {/* Avatar & Monogram Section */}
      <div className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur-md flex flex-col sm:flex-row items-center gap-6">
        <div className="relative w-28 h-28 rounded-2xl overflow-hidden border-2 border-border bg-slate-900 flex items-center justify-center shrink-0">
          {profile.avatar_url ? (
            <Image
              src={profile.avatar_url}
              alt={profile.full_name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="text-center font-mono font-black text-2xl tracking-tighter">
              <span className="text-sky-400">R</span>
              <span className="text-emerald-400">T</span>
            </div>
          )}
        </div>

        <div className="space-y-2 text-center sm:text-left">
          <h3 className="font-bold text-sm text-foreground">Profile Photograph</h3>
          <p className="text-xs text-muted max-w-md">
            Upload an authentic developer portrait or headshot to replace the default initials monogram.
          </p>

          <div className="pt-2">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-border bg-card hover:bg-muted-background text-xs font-semibold text-foreground cursor-pointer transition-colors">
              <Camera className="w-4 h-4 text-primary" />
              <span>{uploading ? "Uploading..." : "Upload New Photo"}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleAvatarUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Personal Identity */}
      <div className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur-md space-y-6">
        <h3 className="font-bold text-base text-foreground border-b border-border pb-3">
          Identity & Core Credentials
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Full Name</label>
            <input
              type="text"
              value={profile.full_name}
              onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Professional Title</label>
            <input
              type="text"
              value={profile.title}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Location</label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Contact Email</label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Brand Statement</label>
            <input
              type="text"
              value={profile.brand_statement}
              onChange={(e) => setProfile({ ...profile, brand_statement: e.target.value })}
              required
              placeholder="e.g. Discipline Beyond Code"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">Hero Badge Text</label>
            <input
              type="text"
              value={profile.hero_badge}
              onChange={(e) => setProfile({ ...profile, hero_badge: e.target.value })}
              required
              placeholder="e.g. Available for Opportunities"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-foreground">Short Introduction (Hero)</label>
          <input
            type="text"
            value={profile.short_intro}
            onChange={(e) => setProfile({ ...profile, short_intro: e.target.value })}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-foreground">Full Biography (About Me Page)</label>
          <textarea
            rows={5}
            value={profile.bio}
            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
            required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover shadow-lg transition-all disabled:opacity-50"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          <span>Save Profile Changes</span>
        </button>
      </div>
    </form>
  );
}

