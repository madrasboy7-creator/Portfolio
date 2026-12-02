"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Experience } from "@/lib/db/types";
import {
  upsertExperienceAction,
  deleteExperienceAction,
} from "@/lib/actions/experience";
import {
  Plus,
  Trash2,
  Edit,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Building2,
  X,
  Loader2,
} from "lucide-react";

export function ExperienceManager({
  initialExperiences,
}: {
  initialExperiences: Experience[];
}) {
  const router = useRouter();
  const [experiences, setExperiences] =
    useState<Experience[]>(initialExperiences);
  const [editingExp, setEditingExp] = useState<Partial<Experience> | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleDelete(id: string, title: string) {
    if (loading) return;
    if (!confirm(`Delete experience "${title}"?`)) return;

    setLoading(true);
    setFeedback(null);
    try {
      const res = await deleteExperienceAction(id);
      if (res.success) {
        setExperiences((prev) => prev.filter((e) => e.id !== id));
        setFeedback({ type: "success", text: `Experience "${title}" deleted.` });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to delete experience.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Error deleting experience." });
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editingExp || loading) return;

    setLoading(true);
    setFeedback(null);
    try {
      const res = await upsertExperienceAction(editingExp);
      if (res.success && res.data) {
        if (editingExp.id) {
          setExperiences((prev) =>
            prev.map((exp) => (exp.id === res.data!.id ? res.data! : exp))
          );
        } else {
          setExperiences((prev) => [...prev, res.data!]);
        }
        setEditingExp(null);
        setFeedback({ type: "success", text: "Experience saved to database." });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Save failed." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error saving experience." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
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

      <div className="flex items-center justify-between p-4 rounded-2xl border border-border bg-card/60">
        <span className="text-xs font-mono text-muted">
          {experiences.length} career &amp; leadership entries recorded
        </span>

        <button
          onClick={() =>
            setEditingExp({
              position: "",
              organization: "",
              employment_type: "Internship",
              start_date: "",
              end_date: "",
              is_current: false,
              description: "",
              responsibilities: [],
              display_order: experiences.length + 1,
              is_visible: true,
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover"
        >
          <Plus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      <div className="space-y-4">
        {experiences.length > 0 ? (
          experiences.map((exp) => (
            <div
              key={exp.id}
              className={`p-6 rounded-2xl border bg-card flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                exp.is_visible ? "border-border" : "border-dashed border-border opacity-65"
              }`}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-sky-500/10 text-sky-500 border border-sky-500/20">
                    {exp.employment_type}
                  </span>
                  {!exp.is_visible && (
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      Hidden
                    </span>
                  )}
                  <span className="text-xs font-mono text-muted flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.start_date} – {exp.is_current ? "Present" : exp.end_date}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground">
                  {exp.position}
                </h3>
                <p className="text-xs font-semibold text-primary flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{exp.organization}</span>
                </p>
                <p className="text-xs text-muted max-w-2xl leading-relaxed">
                  {exp.description}
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setEditingExp(exp)}
                  disabled={loading}
                  className="p-2 rounded-xl border border-border text-muted hover:text-primary hover:bg-muted-background disabled:opacity-50"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(exp.id, exp.position)}
                  disabled={loading}
                  className="p-2 rounded-xl border border-border text-muted hover:text-rose-500 hover:bg-muted-background disabled:opacity-50"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="p-10 rounded-2xl border border-dashed border-border text-center text-xs text-muted">
            No experience entries recorded yet.
          </div>
        )}
      </div>

      {/* Edit / Create Modal */}
      {editingExp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-2xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingExp(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground mb-4">
              {editingExp.id ? "Edit Experience Entry" : "Add Experience Entry"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Position / Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editingExp.position || ""}
                    onChange={(e) =>
                      setEditingExp({ ...editingExp, position: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Organization / Company{" "}
                    <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editingExp.organization || ""}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        organization: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Employment Type
                  </label>
                  <select
                    value={editingExp.employment_type || "Internship"}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        employment_type: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  >
                    <option value="Internship">Internship</option>
                    <option value="Leadership">Leadership</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Contract">Contract</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Start Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editingExp.start_date || ""}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        start_date: e.target.value,
                      })
                    }
                    placeholder="e.g. July 2026"
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    End Date
                  </label>
                  <input
                    type="text"
                    disabled={editingExp.is_current}
                    value={editingExp.end_date || ""}
                    onChange={(e) =>
                      setEditingExp({ ...editingExp, end_date: e.target.value })
                    }
                    placeholder="e.g. August 2026"
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground disabled:opacity-50"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingExp.display_order ?? 0}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        display_order: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-1">
                <label className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <input
                    type="checkbox"
                    checked={editingExp.is_current || false}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        is_current: e.target.checked,
                      })
                    }
                    className="rounded border-border text-primary"
                  />
                  <span>Currently Active Role</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-foreground">
                  <input
                    type="checkbox"
                    checked={editingExp.is_visible ?? true}
                    onChange={(e) =>
                      setEditingExp({
                        ...editingExp,
                        is_visible: e.target.checked,
                      })
                    }
                    className="rounded border-border text-primary"
                  />
                  <span>Visible on Public Site</span>
                </label>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Description <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={3}
                  required
                  value={editingExp.description || ""}
                  onChange={(e) =>
                    setEditingExp({
                      ...editingExp,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Responsibilities (One per line)
                </label>
                <textarea
                  rows={3}
                  value={editingExp.responsibilities?.join("\n") || ""}
                  onChange={(e) =>
                    setEditingExp({
                      ...editingExp,
                      responsibilities: e.target.value
                        .split("\n")
                        .map((r) => r.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder={"Engineered performant frontend components\nIntegrated backend APIs"}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingExp(null)}
                  className="px-4 py-2 rounded-xl border border-border text-xs font-semibold text-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{loading ? "Saving..." : "Save Entry"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
