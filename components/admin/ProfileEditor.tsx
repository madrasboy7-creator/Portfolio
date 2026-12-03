"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Profile } from "@/lib/db/types";
import {
  updateProfileAction,
  updateProfileAvatarAction,
} from "@/lib/actions/profile";
import { uploadAssetAction } from "@/lib/actions/storage";
import {
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Camera,
  Trash2,
} from "lucide-react";

export function ProfileEditor({ initialProfile }: { initialProfile: Profile }) {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [savedHomeAvatarUrl, setSavedHomeAvatarUrl] = useState<string | null>(
    initialProfile.avatar_url
  );
  const [savedAboutAvatarUrl, setSavedAboutAvatarUrl] = useState<string | null>(
    initialProfile.about_avatar_url || null
  );
  const [loading, setLoading] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState<"home" | "about" | null>(
    null
  );
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleAvatarUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    target: "home" | "about"
  ) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || uploadingTarget) return;

    setUploadingTarget(target);
    setFeedback(null);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", target === "about" ? "avatars-about" : "avatars");

    const previousUrl =
      target === "about" ? savedAboutAvatarUrl : savedHomeAvatarUrl;

    try {
      const res = await uploadAssetAction(formData);
      if (res.success && res.url) {
        const dbRes = await updateProfileAvatarAction(
          res.url,
          previousUrl,
          target
        );
        if (dbRes.success && dbRes.data) {
          setProfile(dbRes.data);
          if (target === "about") {
            setSavedAboutAvatarUrl(dbRes.data.about_avatar_url || null);
          } else {
            setSavedHomeAvatarUrl(dbRes.data.avatar_url);
          }
          setFeedback({
            type: "success",
            text:
              target === "about"
                ? "About Me photograph uploaded and saved! Public About Me page updated."
                : "Home photograph uploaded and saved! Public Home page updated.",
          });
          router.refresh();
        } else {
          setProfile((prev) => ({
            ...prev,
            ...(target === "about"
              ? { about_avatar_url: res.url! }
              : { avatar_url: res.url! }),
          }));
          setFeedback({
            type: "error",
            text:
              dbRes.error ||
              "Uploaded to storage, but failed to save photo URL to database.",
          });
        }
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to upload photograph.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Network or server error uploading photograph.",
      });
    } finally {
      setUploadingTarget(null);
    }
  }

  async function handleRemoveAvatar(target: "home" | "about") {
    if (uploadingTarget || loading) return;
    setUploadingTarget(target);
    setFeedback(null);
    const previousUrl =
      target === "about" ? savedAboutAvatarUrl : savedHomeAvatarUrl;

    try {
      const dbRes = await updateProfileAvatarAction(null, previousUrl, target);
      if (dbRes.success && dbRes.data) {
        setProfile(dbRes.data);
        if (target === "about") {
          setSavedAboutAvatarUrl(null);
        } else {
          setSavedHomeAvatarUrl(null);
        }
        setFeedback({
          type: "success",
          text:
            target === "about"
              ? "About Me photograph removed from database."
              : "Home photograph removed from database.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: dbRes.error || "Failed to remove photograph.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Error removing photograph." });
    } finally {
      setUploadingTarget(null);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (loading || uploadingTarget) return;

    setLoading(true);
    setFeedback(null);

    try {
      const res = await updateProfileAction(
        profile,
        savedHomeAvatarUrl,
        savedAboutAvatarUrl
      );
      if (res.success && res.data) {
        setProfile(res.data);
        setSavedHomeAvatarUrl(res.data.avatar_url);
        setSavedAboutAvatarUrl(res.data.about_avatar_url || null);
        setFeedback({
          type: "success",
          text: "Profile saved to database! Public portfolio refreshed.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to update profile.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        text: "An unexpected error occurred while saving profile.",
      });
    } finally {
      setLoading(false);
    }
  }

  const renderPhotoCard = (
    target: "home" | "about",
    title: string,
    description: string,
    imageUrl: string | null | undefined
  ) => {
    const isUploading = uploadingTarget === target;
    return (
      <div className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur-md flex flex-col sm:flex-row items-center gap-5">
        <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-border bg-slate-900 flex items-center justify-center shrink-0">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={`${profile.full_name} (${title})`}
              fill
              className="object-cover object-top"
            />
          ) : (
            <div className="text-center font-mono font-black text-xl tracking-tighter">
              <span className="text-sky-400">R</span>
              <span className="text-emerald-400">T</span>
            </div>
          )}
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <h3 className="font-bold text-sm text-foreground">{title}</h3>
          <p className="text-xs text-muted">{description}</p>

          <div className="pt-1 flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border bg-card hover:bg-muted-background text-xs font-semibold text-foreground cursor-pointer transition-colors">
              {isUploading ? (
                <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
              ) : (
                <Camera className="w-3.5 h-3.5 text-primary" />
              )}
              <span>{isUploading ? "Uploading..." : "Upload Photo"}</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                onChange={(e) => handleAvatarUpload(e, target)}
                disabled={Boolean(uploadingTarget) || loading}
                className="hidden"
              />
            </label>

            {imageUrl && (
              <button
                type="button"
                disabled={Boolean(uploadingTarget) || loading}
                onClick={() => handleRemoveAvatar(target)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-border text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      {feedback && (
        <div
          className={`p-4 rounded-xl text-xs flex items-center gap-2.5 ${
            feedback.type === "success"
              ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 dark:text-emerald-400"
              : "bg-rose-500/10 border border-rose-500/30 text-rose-500 dark:text-rose-400"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Separate Home & About Me Photograph Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {renderPhotoCard(
          "home",
          "Home Section Photograph",
          "Displayed in the Home Hero cutout showcase (PNG, JPG, WEBP).",
          profile.avatar_url
        )}
        {renderPhotoCard(
          "about",
          "About Me Section Photograph",
          "Displayed separately on the About Me page (PNG, JPG, WEBP).",
          profile.about_avatar_url
        )}
      </div>

      {/* Personal Identity */}
      <div className="p-6 rounded-2xl border border-border bg-card/60 backdrop-blur-md space-y-6">
        <h3 className="font-bold text-base text-foreground border-b border-border pb-3">
          Identity, Contact &amp; Core Credentials
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={profile.full_name}
              onChange={(e) =>
                setProfile({ ...profile, full_name: e.target.value })
              }
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">
              Designation / Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={profile.title}
              onChange={(e) => setProfile({ ...profile, title: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">
              Location <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={profile.location}
              onChange={(e) =>
                setProfile({ ...profile, location: e.target.value })
              }
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">
              Contact Email <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              value={profile.email}
              onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              required
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">
              Phone Number (Optional)
            </label>
            <input
              type="tel"
              value={profile.phone || ""}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-foreground">
              Tagline / Brand Statement
            </label>
            <input
              type="text"
              value={profile.brand_statement}
              onChange={(e) =>
                setProfile({ ...profile, brand_statement: e.target.value })
              }
              required
              placeholder="e.g. Discipline Beyond Code"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>

          <div className="space-y-2 sm:col-span-2">
            <label className="text-xs font-semibold text-foreground">
              Availability / Hero Badge Text
            </label>
            <input
              type="text"
              value={profile.hero_badge}
              onChange={(e) =>
                setProfile({ ...profile, hero_badge: e.target.value })
              }
              required
              placeholder="e.g. Available for Opportunities"
              className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-foreground">
            Short Introduction (Home Page) <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={profile.short_intro}
            onChange={(e) =>
              setProfile({ ...profile, short_intro: e.target.value })
            }
            required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-sky-500 text-xs text-foreground"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-foreground">
            Full Biography (About Me Page) <span className="text-rose-500">*</span>
          </label>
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
          disabled={loading || Boolean(uploadingTarget)}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover shadow-lg transition-all disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          <span>{loading ? "Saving..." : "Save Profile Changes"}</span>
        </button>
      </div>
    </form>
  );
}
