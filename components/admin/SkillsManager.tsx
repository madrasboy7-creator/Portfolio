"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Skill, SkillCategory } from "@/lib/db/types";
import {
  upsertSkillAction,
  deleteSkillAction,
  toggleSkillStatusAction,
  upsertSkillCategoryAction,
  deleteSkillCategoryAction,
} from "@/lib/actions/skills";
import { SkillBrandIcon } from "@/components/public/SkillBrandIcon";
import {
  Plus,
  Trash2,
  Edit,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Eye,
  EyeOff,
  FolderPlus,
} from "lucide-react";

const ICON_OPTIONS = [
  "Code2",
  "React",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind",
  "Framer",
  "Node.js",
  "Express",
  "PostgreSQL",
  "Supabase",
  "Python",
  "Git",
  "Figma",
  "VS Code",
  "Postman",
  "Render",
  "Flutter",
  "Database",
  "Server",
  "Globe",
  "Terminal",
  "Layers",
];

export function SkillsManager({
  initialSkills,
  initialCategories,
}: {
  initialSkills: Skill[];
  initialCategories: SkillCategory[];
}) {
  const router = useRouter();
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [categories, setCategories] =
    useState<SkillCategory[]>(initialCategories);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
  const [editingCategory, setEditingCategory] =
    useState<Partial<SkillCategory> | null>(null);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const filtered = skills.filter((s) => {
    if (activeCategory === "All") return true;
    return s.category_id === activeCategory || s.category_name === activeCategory;
  });

  async function handleToggleStatus(id: string, current: boolean) {
    if (loading) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await toggleSkillStatusAction(id, !current);
      if (res.success) {
        setSkills((prev) =>
          prev.map((s) => (s.id === id ? { ...s, is_enabled: !current } : s))
        );
        setFeedback({
          type: "success",
          text: `Skill ${!current ? "enabled" : "hidden"} on public portfolio.`,
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to toggle skill visibility.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string, name: string) {
    if (loading) return;
    if (!confirm(`Delete skill "${name}"?`)) return;

    setLoading(true);
    setFeedback(null);
    try {
      const res = await deleteSkillAction(id);
      if (res.success) {
        setSkills((prev) => prev.filter((s) => s.id !== id));
        setFeedback({ type: "success", text: `Skill "${name}" deleted.` });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to delete skill.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveSkill(e: React.FormEvent) {
    e.preventDefault();
    if (!editingSkill || loading) return;

    setLoading(true);
    setFeedback(null);

    try {
      const res = await upsertSkillAction(editingSkill);
      if (res.success && res.data) {
        const cat = categories.find((c) => c.id === res.data!.category_id);
        const enriched: Skill = {
          ...res.data,
          category_name: cat?.name || "General",
        };

        if (editingSkill.id) {
          setSkills((prev) =>
            prev.map((s) => (s.id === enriched.id ? enriched : s))
          );
        } else {
          setSkills((prev) => [...prev, enriched]);
        }
        setEditingSkill(null);
        setFeedback({ type: "success", text: "Skill saved to database." });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Save failed." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error saving skill." });
    } finally {
      setLoading(false);
    }
  }

  async function handleSaveCategory(e: React.FormEvent) {
    e.preventDefault();
    if (!editingCategory || loading) return;

    setLoading(true);
    setFeedback(null);

    try {
      const res = await upsertSkillCategoryAction(editingCategory);
      if (res.success && res.data) {
        const savedCat = res.data;
        if (editingCategory.id) {
          setCategories((prev) =>
            prev.map((c) => (c.id === savedCat.id ? savedCat : c))
          );
          setSkills((prev) =>
            prev.map((s) =>
              s.category_id === savedCat.id
                ? { ...s, category_name: savedCat.name }
                : s
            )
          );
        } else {
          setCategories((prev) => [...prev, savedCat]);
        }
        setEditingCategory(null);
        setFeedback({ type: "success", text: "Category saved to database." });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Failed to save category." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error saving category." });
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteCategory(cat: SkillCategory) {
    if (loading) return;
    if (
      !confirm(
        `Delete category "${cat.name}"? Any skills inside this category will also be removed.`
      )
    ) {
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const res = await deleteSkillCategoryAction(cat.id);
      if (res.success) {
        setCategories((prev) => prev.filter((c) => c.id !== cat.id));
        setSkills((prev) => prev.filter((s) => s.category_id !== cat.id));
        if (activeCategory === cat.id) setActiveCategory("All");
        setFeedback({ type: "success", text: `Category "${cat.name}" removed.` });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to delete category.",
        });
      }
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

      {/* Header, Category Filter & Actions */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card/60 backdrop-blur-md">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-2 lg:pb-0">
          <button
            onClick={() => setActiveCategory("All")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap ${
              activeCategory === "All"
                ? "bg-primary text-primary-foreground"
                : "text-muted hover:text-foreground hover:bg-muted-background"
            }`}
          >
            All Categories ({skills.length})
          </button>
          {categories.map((cat) => (
            <div key={cat.id} className="inline-flex items-center gap-1 shrink-0">
              <button
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted hover:text-foreground hover:bg-muted-background"
                }`}
              >
                {cat.name}
              </button>
              {activeCategory === cat.id && (
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setEditingCategory(cat)}
                    className="p-1 rounded-lg border border-border text-muted hover:text-primary"
                    title="Edit Category"
                  >
                    <Edit className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteCategory(cat)}
                    className="p-1 rounded-lg border border-border text-muted hover:text-rose-500"
                    title="Delete Category"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() =>
              setEditingCategory({
                name: "",
                display_order: categories.length + 1,
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-border bg-card hover:bg-muted-background font-semibold text-xs text-foreground"
          >
            <FolderPlus className="w-4 h-4 text-primary" />
            <span>Add Category</span>
          </button>

          <button
            type="button"
            disabled={categories.length === 0}
            onClick={() =>
              setEditingSkill({
                category_id:
                  activeCategory !== "All"
                    ? activeCategory
                    : categories[0]?.id || "",
                name: "",
                icon: "Code2",
                proficiency: null,
                is_featured: false,
                display_order: skills.length + 1,
                is_enabled: true,
              })
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover disabled:opacity-50"
          >
            <Plus className="w-4 h-4" />
            <span>Add Skill</span>
          </button>
        </div>
      </div>

      {/* Skills Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((skill) => (
            <div
              key={skill.id}
              className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                skill.is_enabled
                  ? "bg-card border-border hover:border-primary/40"
                  : "bg-muted-background/40 border-dashed border-border opacity-60"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-muted-background border border-border flex items-center justify-center shrink-0">
                  <SkillBrandIcon
                    name={skill.name}
                    icon={skill.icon}
                    className="w-5 h-5"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-foreground truncate">
                      {skill.name}
                    </span>
                    {skill.is_featured && (
                      <span title="Featured" className="shrink-0">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      </span>
                    )}
                  </div>
                  <span className="text-[10px] text-muted font-mono block truncate">
                    {skill.category_name || "General"}
                    {typeof skill.proficiency === "number"
                      ? ` • ${skill.proficiency}%`
                      : ""}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => handleToggleStatus(skill.id, skill.is_enabled)}
                  disabled={loading}
                  className="p-1.5 rounded-lg border border-border text-muted hover:text-foreground disabled:opacity-50"
                  title={
                    skill.is_enabled
                      ? "Disable visibility"
                      : "Enable visibility"
                  }
                >
                  {skill.is_enabled ? (
                    <Eye className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={() => setEditingSkill(skill)}
                  disabled={loading}
                  className="p-1.5 rounded-lg border border-border text-muted hover:text-primary disabled:opacity-50"
                  title="Edit Skill"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDelete(skill.id, skill.name)}
                  disabled={loading}
                  className="p-1.5 rounded-lg border border-border text-muted hover:text-rose-500 disabled:opacity-50"
                  title="Delete Skill"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-12 rounded-2xl border border-dashed border-border text-center text-xs text-muted">
          No skills found in this view. Add a skill or select another category.
        </div>
      )}

      {/* Edit / Add Skill Modal */}
      {editingSkill && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-5 my-8">
            <button
              onClick={() => setEditingSkill(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-foreground">
              {editingSkill.id ? "Edit Skill" : "Add Technical Skill"}
            </h3>

            <form onSubmit={handleSaveSkill} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Skill Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editingSkill.name || ""}
                  onChange={(e) =>
                    setEditingSkill({ ...editingSkill, name: e.target.value })
                  }
                  placeholder="e.g. Next.js App Router"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Category <span className="text-rose-500">*</span>
                </label>
                <select
                  value={editingSkill.category_id || categories[0]?.id || ""}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      category_id: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Icon / Brand Key
                  </label>
                  <select
                    value={editingSkill.icon || "Code2"}
                    onChange={(e) =>
                      setEditingSkill({ ...editingSkill, icon: e.target.value })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Proficiency % (0–100)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={editingSkill.proficiency ?? ""}
                    onChange={(e) => {
                      const val = e.target.value;
                      setEditingSkill({
                        ...editingSkill,
                        proficiency: val === "" ? null : Number(val),
                      });
                    }}
                    placeholder="Optional (e.g. 90)"
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Display Order
                </label>
                <input
                  type="number"
                  value={editingSkill.display_order ?? 0}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      display_order: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="is_featured_skill"
                  checked={editingSkill.is_featured || false}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      is_featured: e.target.checked,
                    })
                  }
                  className="rounded border-border text-primary"
                />
                <label
                  htmlFor="is_featured_skill"
                  className="text-xs font-semibold text-foreground"
                >
                  Highlight as Core Featured Skill
                </label>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_enabled_skill"
                  checked={editingSkill.is_enabled ?? true}
                  onChange={(e) =>
                    setEditingSkill({
                      ...editingSkill,
                      is_enabled: e.target.checked,
                    })
                  }
                  className="rounded border-border text-primary"
                />
                <label
                  htmlFor="is_enabled_skill"
                  className="text-xs font-semibold text-foreground"
                >
                  Active &amp; Visible on Public Site
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingSkill(null)}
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
                  <span>{loading ? "Saving..." : "Save Skill"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit / Add Category Modal */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-sm rounded-3xl border border-border bg-card p-6 shadow-2xl space-y-5">
            <button
              onClick={() => setEditingCategory(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-bold text-foreground">
              {editingCategory.id ? "Edit Category" : "Add Skill Category"}
            </h3>

            <form onSubmit={handleSaveCategory} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Category Name <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editingCategory.name || ""}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      name: e.target.value,
                    })
                  }
                  placeholder="e.g. Cloud & DevOps"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Display Order
                </label>
                <input
                  type="number"
                  value={editingCategory.display_order ?? 0}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      display_order: parseInt(e.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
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
                  <span>{loading ? "Saving..." : "Save Category"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
