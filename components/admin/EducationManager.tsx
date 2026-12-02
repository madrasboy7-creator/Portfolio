"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Education } from "@/lib/db/types";
import {
  upsertEducationAction,
  deleteEducationAction,
} from "@/lib/actions/education";
import {
  Plus,
  Trash2,
  Edit,
  Building2,
  Calendar,
  X,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

export function EducationManager({
  initialEducation,
}: {
  initialEducation: Education[];
}) {
  const router = useRouter();
  const [educationList, setEducationList] =
    useState<Education[]>(initialEducation);
  const [editingEdu, setEditingEdu] = useState<Partial<Education> | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleDelete(id: string, degree: string) {
    if (loading) return;
    if (!confirm(`Delete education record "${degree}"?`)) return;

    setLoading(true);
    setFeedback(null);
    try {
      const res = await deleteEducationAction(id);
      if (res.success) {
        setEducationList((prev) => prev.filter((e) => e.id !== id));
        setFeedback({ type: "success", text: `Deleted "${degree}".` });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to delete education record.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Error deleting education record." });
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editingEdu || loading) return;

    setLoading(true);
    setFeedback(null);
    try {
      const res = await upsertEducationAction(editingEdu);
      if (res.success && res.data) {
        if (editingEdu.id) {
          setEducationList((prev) =>
            prev.map((e) => (e.id === res.data!.id ? res.data! : e))
          );
        } else {
          setEducationList((prev) => [...prev, res.data!]);
        }
        setEditingEdu(null);
        setFeedback({
          type: "success",
          text: "Education record saved to database.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to save education record.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Error saving education record." });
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
          {educationList.length} academic qualification entries
        </span>

        <button
          onClick={() =>
            setEditingEdu({
              institution: "",
              degree: "",
              department: "Department of Computer Applications",
              start_year: "2024",
              graduation_year: "2027",
              current_status: "Expected Graduation: 2027",
              description: "",
              display_order: educationList.length + 1,
              is_visible: true,
            })
          }
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover"
        >
          <Plus className="w-4 h-4" />
          <span>Add Education Record</span>
        </button>
      </div>

      <div className="space-y-4">
        {educationList.length > 0 ? (
          educationList.map((edu) => (
            <div
              key={edu.id}
              className={`p-6 rounded-2xl border bg-card flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                edu.is_visible
                  ? "border-border"
                  : "border-dashed border-border opacity-65"
              }`}
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    {edu.current_status}
                  </span>
                  {!edu.is_visible && (
                    <span className="px-2 py-0.5 text-[10px] font-semibold rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                      Hidden
                    </span>
                  )}
                  <span className="text-xs font-mono text-muted flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.start_year} – {edu.graduation_year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-foreground">
                  {edu.degree}
                </h3>
                <p className="text-xs font-semibold text-primary flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>{edu.institution}</span>
                </p>
                {edu.description && (
                  <p className="text-xs text-muted max-w-2xl leading-relaxed">
                    {edu.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => setEditingEdu(edu)}
                  disabled={loading}
                  className="p-2 rounded-xl border border-border text-muted hover:text-primary hover:bg-muted-background disabled:opacity-50"
                  title="Edit"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(edu.id, edu.degree)}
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
            No education records stored yet.
          </div>
        )}
      </div>

      {editingEdu && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-lg rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl my-8">
            <button
              onClick={() => setEditingEdu(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-foreground mb-4">
              {editingEdu.id ? "Edit Education Record" : "Add Education Record"}
            </h3>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Degree / Major <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editingEdu.degree || ""}
                  onChange={(e) =>
                    setEditingEdu({ ...editingEdu, degree: e.target.value })
                  }
                  placeholder="e.g. Bachelor of Computer Applications"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Institution / University{" "}
                  <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editingEdu.institution || ""}
                  onChange={(e) =>
                    setEditingEdu({
                      ...editingEdu,
                      institution: e.target.value,
                    })
                  }
                  placeholder="e.g. Prince Shri Venkateshwara Arts and Science College"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Start Year <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editingEdu.start_year || ""}
                    onChange={(e) =>
                      setEditingEdu({
                        ...editingEdu,
                        start_year: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Graduation Year <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editingEdu.graduation_year || ""}
                    onChange={(e) =>
                      setEditingEdu({
                        ...editingEdu,
                        graduation_year: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Status / Progress
                  </label>
                  <input
                    type="text"
                    value={editingEdu.current_status || ""}
                    onChange={(e) =>
                      setEditingEdu({
                        ...editingEdu,
                        current_status: e.target.value,
                      })
                    }
                    placeholder="e.g. Expected Graduation: 2027"
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingEdu.display_order ?? 0}
                    onChange={(e) =>
                      setEditingEdu({
                        ...editingEdu,
                        display_order: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Curriculum Description
                </label>
                <textarea
                  rows={3}
                  value={editingEdu.description || ""}
                  onChange={(e) =>
                    setEditingEdu({
                      ...editingEdu,
                      description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <input
                  type="checkbox"
                  checked={editingEdu.is_visible ?? true}
                  onChange={(e) =>
                    setEditingEdu({
                      ...editingEdu,
                      is_visible: e.target.checked,
                    })
                  }
                  className="rounded border-border text-primary"
                />
                <span>Visible on Public Site</span>
              </label>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingEdu(null)}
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
                  <span>{loading ? "Saving..." : "Save Record"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
