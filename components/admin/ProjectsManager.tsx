"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Project } from "@/lib/db/types";
import {
  upsertProjectAction,
  deleteProjectAction,
  toggleProjectPublishAction,
  duplicateProjectAction,
} from "@/lib/actions/projects";
import { uploadAssetAction } from "@/lib/actions/storage";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  Copy,
  Eye,
  CheckCircle2,
  AlertCircle,
  Loader2,
  X,
  Sparkles,
  Camera,
} from "lucide-react";

export function ProjectsManager({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [editingProject, setEditingProject] =
    useState<Partial<Project> | null>(null);
  const [previousCoverUrl, setPreviousCoverUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const filtered = projects.filter((p) => {
    const matchCat = filterCategory === "All" || p.category === filterCategory;
    const matchQuery =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.short_description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchQuery;
  });

  function openEditModal(project: Project) {
    setPreviousCoverUrl(project.cover_image_url);
    setEditingProject(project);
    setFeedback(null);
  }

  function openNewModal() {
    setPreviousCoverUrl(null);
    setEditingProject({
      title: "",
      slug: "",
      category: "Professional",
      short_description: "",
      full_description: "",
      cover_image_url: null,
      gallery_images: [],
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      features: [],
      dev_status: "Completed",
      status: "published",
      is_featured: false,
      display_order: projects.length + 1,
    });
    setFeedback(null);
  }

  async function handleTogglePublish(id: string, currentStatus: string) {
    if (loading) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await toggleProjectPublishAction(id, currentStatus);
      if (res.success && res.newStatus) {
        setProjects((prev) =>
          prev.map((p) =>
            p.id === id ? { ...p, status: res.newStatus as any } : p
          )
        );
        setFeedback({
          type: "success",
          text: `Project status updated to ${res.newStatus}.`,
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to update publish status.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string, title: string) {
    if (loading) return;
    if (
      !confirm(
        `Are you sure you want to delete "${title}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    setLoading(true);
    setFeedback(null);
    try {
      const res = await deleteProjectAction(id);
      if (res.success) {
        setProjects((prev) => prev.filter((p) => p.id !== id));
        setFeedback({ type: "success", text: `Project "${title}" deleted.` });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to delete project.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDuplicate(id: string) {
    if (loading) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await duplicateProjectAction(id);
      if (res.success && res.data) {
        setProjects((prev) => [res.data!, ...prev]);
        setFeedback({
          type: "success",
          text: "Project duplicated as Draft.",
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to duplicate project.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !editingProject || uploading) return;

    setUploading(true);
    setFeedback(null);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "projects");

    try {
      const res = await uploadAssetAction(formData);
      if (res.success && res.url) {
        setEditingProject((prev) =>
          prev ? { ...prev, cover_image_url: res.url } : null
        );
        setFeedback({
          type: "success",
          text: "Cover image uploaded. Click Save Project to apply.",
        });
      } else {
        setFeedback({ type: "error", text: res.error || "Upload failed." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error uploading project cover image." });
    } finally {
      setUploading(false);
    }
  }

  async function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file || !editingProject || uploading) return;

    setUploading(true);
    setFeedback(null);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "projects");

    try {
      const res = await uploadAssetAction(formData);
      if (res.success && res.url) {
        setEditingProject((prev) =>
          prev
            ? {
                ...prev,
                gallery_images: [...(prev.gallery_images || []), res.url!],
              }
            : null
        );
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Gallery image upload failed.",
        });
      }
    } catch {
      setFeedback({ type: "error", text: "Error uploading gallery image." });
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    if (!editingProject || loading || uploading) return;

    setLoading(true);
    setFeedback(null);

    try {
      const res = await upsertProjectAction(editingProject, previousCoverUrl);
      if (res.success && res.data) {
        if (editingProject.id) {
          setProjects((prev) =>
            prev.map((p) => (p.id === res.data!.id ? res.data! : p))
          );
        } else {
          setProjects((prev) => [res.data!, ...prev]);
        }
        setEditingProject(null);
        setPreviousCoverUrl(null);
        setFeedback({
          type: "success",
          text: "Project saved and synced with database.",
        });
        router.refresh();
      } else {
        setFeedback({ type: "error", text: res.error || "Save failed." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error saving project." });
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

      {/* Action and Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card/60 backdrop-blur-md">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          {["All", "Professional", "Personal"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                filterCategory === cat
                  ? "bg-primary text-primary-foreground"
                  : "text-muted hover:text-foreground hover:bg-muted-background"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-60">
            <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter projects..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-border bg-background text-xs text-foreground"
            />
          </div>

          <button
            onClick={openNewModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Project</span>
          </button>
        </div>
      </div>

      {/* Projects Table */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted-background border-b border-border text-muted font-mono uppercase text-[10px]">
              <tr>
                <th className="px-4 py-3">Project</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Dev Status</th>
                <th className="px-4 py-3">Featured</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.length > 0 ? (
                filtered.map((project) => (
                  <tr
                    key={project.id}
                    className="hover:bg-muted-background/40 transition-colors"
                  >
                    <td className="px-4 py-3">
                      <div className="font-bold text-foreground text-sm">
                        {project.title}
                      </div>
                      <div className="text-muted text-[11px] line-clamp-1 max-w-sm">
                        {project.short_description}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-foreground font-mono">
                      {project.category}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() =>
                          handleTogglePublish(project.id, project.status)
                        }
                        disabled={loading}
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border disabled:opacity-50 ${
                          project.status === "published"
                            ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                            : "bg-amber-500/10 text-amber-500 border-amber-500/30"
                        }`}
                        title="Click to toggle publish status"
                      >
                        {project.status.toUpperCase()}
                      </button>
                    </td>
                    <td className="px-4 py-3 font-mono text-muted">
                      {project.dev_status}
                    </td>
                    <td className="px-4 py-3">
                      {project.is_featured ? (
                        <span className="text-amber-500 font-semibold flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Yes</span>
                        </span>
                      ) : (
                        <span className="text-muted">No</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <a
                          href={`${process.env.NEXT_PUBLIC_PORTFOLIO_URL || ""}/projects/${project.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg border border-border text-muted hover:text-primary"
                          title="Preview Public Page"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </a>
                        <button
                          onClick={() => handleDuplicate(project.id)}
                          disabled={loading}
                          className="p-1.5 rounded-lg border border-border text-muted hover:text-foreground disabled:opacity-50"
                          title="Duplicate Project"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => openEditModal(project)}
                          disabled={loading}
                          className="p-1.5 rounded-lg border border-border text-muted hover:text-primary disabled:opacity-50"
                          title="Edit Project"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(project.id, project.title)}
                          disabled={loading}
                          className="p-1.5 rounded-lg border border-border text-muted hover:text-rose-500 disabled:opacity-50"
                          title="Delete Project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-12 text-center text-xs text-muted"
                  >
                    No projects found. Click &quot;Add Project&quot; to create one.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Create Modal */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="relative w-full max-w-3xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl my-8 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setEditingProject(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-foreground mb-6">
              {editingProject.id ? "Edit Project" : "Create New Project"}
            </h3>

            <form onSubmit={handleSaveProject} className="space-y-6">
              {/* Cover Image */}
              <div className="p-4 rounded-xl border border-border bg-muted-background/40 flex flex-wrap items-center gap-4">
                <div className="relative w-24 h-16 rounded-lg bg-slate-900 overflow-hidden border border-border shrink-0">
                  {editingProject.cover_image_url ? (
                    <Image
                      src={editingProject.cover_image_url}
                      alt="Cover"
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-muted font-mono">
                      No Image
                    </div>
                  )}
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-foreground block">
                    Cover Image
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-semibold cursor-pointer hover:bg-muted-background">
                      <Camera className="w-3.5 h-3.5 text-primary" />
                      <span>
                        {uploading ? "Uploading..." : "Upload Cover Image"}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                        onChange={handleImageUpload}
                        disabled={uploading || loading}
                        className="hidden"
                      />
                    </label>
                    {editingProject.cover_image_url && (
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProject({
                            ...editingProject,
                            cover_image_url: null,
                          })
                        }
                        className="px-2.5 py-1.5 rounded-lg border border-border text-xs text-rose-500 hover:bg-rose-500/10"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Gallery Images */}
              <div className="p-4 rounded-xl border border-border bg-muted-background/30 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-foreground">
                    Gallery Images ({editingProject.gallery_images?.length || 0})
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-xs font-semibold cursor-pointer hover:bg-muted-background">
                    <Plus className="w-3.5 h-3.5 text-primary" />
                    <span>Add Gallery Image</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
                      onChange={handleGalleryUpload}
                      disabled={uploading || loading}
                      className="hidden"
                    />
                  </label>
                </div>

                {editingProject.gallery_images &&
                  editingProject.gallery_images.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {editingProject.gallery_images.map((imgUrl, idx) => (
                        <div
                          key={idx}
                          className="relative w-20 h-14 rounded-lg overflow-hidden border border-border group"
                        >
                          <Image
                            src={imgUrl}
                            alt={`Gallery ${idx + 1}`}
                            fill
                            className="object-cover"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProject({
                                ...editingProject,
                                gallery_images: (
                                  editingProject.gallery_images || []
                                ).filter((_, i) => i !== idx),
                              })
                            }
                            className="absolute top-1 right-1 p-0.5 rounded bg-slate-950/80 text-white hover:bg-rose-600"
                            title="Remove gallery image"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Project Title <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={editingProject.title || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        title: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Slug (URL)
                  </label>
                  <input
                    type="text"
                    value={editingProject.slug || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        slug: e.target.value,
                      })
                    }
                    placeholder="Leave empty to auto-generate"
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Category
                  </label>
                  <select
                    value={editingProject.category || "Professional"}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        category: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  >
                    <option value="Professional">Professional</option>
                    <option value="Personal">Personal</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Development Status
                  </label>
                  <select
                    value={editingProject.dev_status || "Completed"}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        dev_status: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Beta">Beta</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Publishing Status
                  </label>
                  <select
                    value={editingProject.status || "published"}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        status: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={editingProject.display_order ?? 0}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        display_order: parseInt(e.target.value) || 0,
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Short Description <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={editingProject.short_description || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      short_description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Project Objective
                </label>
                <input
                  type="text"
                  value={editingProject.objective || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      objective: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Full Architectural Description{" "}
                  <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={4}
                  required
                  value={editingProject.full_description || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      full_description: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Technologies (Comma separated)
                </label>
                <input
                  type="text"
                  value={editingProject.technologies?.join(", ") || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      technologies: e.target.value
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="React, Next.js, PostgreSQL"
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">
                  Key Features (One per line)
                </label>
                <textarea
                  rows={3}
                  value={editingProject.features?.join("\n") || ""}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      features: e.target.value
                        .split("\n")
                        .map((f) => f.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder={"Feature 1\nFeature 2"}
                  className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    GitHub URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={editingProject.github_url || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        github_url: e.target.value,
                      })
                    }
                    placeholder="https://github.com/..."
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">
                    Live Demo URL (Optional)
                  </label>
                  <input
                    type="url"
                    value={editingProject.demo_url || ""}
                    onChange={(e) =>
                      setEditingProject({
                        ...editingProject,
                        demo_url: e.target.value,
                      })
                    }
                    placeholder="https://app.com"
                    className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs text-foreground"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="is_featured"
                  checked={editingProject.is_featured || false}
                  onChange={(e) =>
                    setEditingProject({
                      ...editingProject,
                      is_featured: e.target.checked,
                    })
                  }
                  className="rounded border-border text-primary"
                />
                <label
                  htmlFor="is_featured"
                  className="text-xs font-semibold text-foreground"
                >
                  Mark as Featured Project on Public Homepage
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="px-4 py-2 rounded-xl border border-border text-xs font-semibold text-muted hover:text-foreground"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={loading || uploading}
                  className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover disabled:opacity-50"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{loading ? "Saving..." : "Save Project"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
