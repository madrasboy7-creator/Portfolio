"use client";

import React, { useState } from "react";
import { Resume } from "@/lib/db/types";
import {
  upsertResumeAction,
  setActiveResumeAction,
  deleteResumeAction,
} from "@/lib/actions/resume";
import { uploadAssetAction } from "@/lib/actions/storage";
import {
  FileText,
  Upload,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Trash2,
  Eye,
  Check,
} from "lucide-react";

export function ResumeManager({ initialResumes }: { initialResumes: Resume[] }) {
  const [resumes, setResumes] = useState<Resume[]>(initialResumes);
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const activeResume = resumes.find((r) => r.is_active) || resumes[0];

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Please upload a PDF document.");
      return;
    }

    setUploading(true);
    setFeedback(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", "resumes");

    try {
      const uploadRes = await uploadAssetAction(formData);
      if (uploadRes.success && uploadRes.url) {
        const fileSizeMB = (file.size / 1024).toFixed(0) + " KB";
        const newVersion = (resumes.length + 1).toFixed(1);

        const newRecord: Partial<Resume> = {
          title: `R.N. Thirukailash – Resume v${newVersion}`,
          file_url: uploadRes.url,
          file_size: fileSizeMB,
          version: newVersion,
          is_active: true,
          is_visible: true,
        };

        const dbRes = await upsertResumeAction(newRecord);
        if (dbRes.success && dbRes.data) {
          setResumes((prev) => [
            dbRes.data,
            ...prev.map((r) => ({ ...r, is_active: false })),
          ]);
          setFeedback({ type: "success", text: "New resume version uploaded and activated!" });
        }
      } else {
        setFeedback({ type: "error", text: uploadRes.error || "Upload failed." });
      }
    } catch {
      setFeedback({ type: "error", text: "Error during resume upload." });
    } finally {
      setUploading(false);
    }
  }

  async function handleSetActive(id: string) {
    const res = await setActiveResumeAction(id);
    if (res.success) {
      setResumes((prev) =>
        prev.map((r) => ({ ...r, is_active: r.id === id }))
      );
      setFeedback({ type: "success", text: "Active resume updated." });
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this resume version?")) return;
    const res = await deleteResumeAction(id);
    if (res.success) {
      setResumes((prev) => prev.filter((r) => r.id !== id));
      setFeedback({ type: "success", text: "Resume version removed." });
    }
  }

  return (
    <div className="space-y-8 max-w-4xl">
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

      {/* Active Resume Card */}
      {activeResume && (
        <div className="p-6 sm:p-8 rounded-3xl border border-emerald-500/40 bg-card/80 backdrop-blur-md space-y-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-semibold flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5" />
              <span>Active Public Resume</span>
            </span>
            <span className="text-xs font-mono text-muted">
              v{activeResume.version} • {activeResume.file_size || "PDF"}
            </span>
          </div>

          <h3 className="text-xl font-bold text-foreground">
            {activeResume.title}
          </h3>

          <p className="text-xs text-muted">
            All public website download buttons and resume links route to this active file.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={activeResume.file_url}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Download Active PDF</span>
            </a>

            <a
              href={activeResume.file_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-border bg-card text-foreground font-semibold text-xs hover:bg-muted-background"
            >
              <Eye className="w-4 h-4 text-primary" />
              <span>Preview in Browser</span>
            </a>
          </div>
        </div>
      )}

      {/* Upload New Version Dropzone */}
      <div className="p-8 rounded-3xl border-2 border-dashed border-border bg-card/40 text-center space-y-3">
        <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 flex items-center justify-center mx-auto">
          <Upload className="w-6 h-6" />
        </div>
        <div>
          <h4 className="font-bold text-sm text-foreground">
            Upload New Resume Version (PDF)
          </h4>
          <p className="text-xs text-muted mt-1 max-w-sm mx-auto">
            Upload an updated PDF from your computer. It will automatically be stored in Supabase Storage and set as the active version.
          </p>
        </div>

        <div className="pt-2">
          <label className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary-hover cursor-pointer shadow-lg disabled:opacity-50">
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Uploading & Publishing...</span>
              </>
            ) : (
              <>
                <FileText className="w-4 h-4" />
                <span>Select PDF File</span>
              </>
            )}
            <input
              type="file"
              accept="application/pdf"
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Version History Table */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-foreground">
          Resume Version History
        </h3>

        <div className="rounded-2xl border border-border bg-card overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted-background border-b border-border text-muted font-mono uppercase text-[10px]">
              <tr>
                <th className="px-4 py-3">Version</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {resumes.map((r) => (
                <tr key={r.id} className="hover:bg-muted-background/40">
                  <td className="px-4 py-3 font-mono font-bold text-foreground">
                    v{r.version}
                  </td>
                  <td className="px-4 py-3 text-foreground font-semibold">
                    {r.title}
                  </td>
                  <td className="px-4 py-3 font-mono text-muted">
                    {r.file_size || "PDF"}
                  </td>
                  <td className="px-4 py-3">
                    {r.is_active ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        ACTIVE
                      </span>
                    ) : (
                      <button
                        onClick={() => handleSetActive(r.id)}
                        className="text-[11px] text-primary hover:underline font-semibold"
                      >
                        Set as Active
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <a
                        href={r.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg border border-border text-muted hover:text-primary"
                        title="Download / View"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </a>
                      {!r.is_active && (
                        <button
                          onClick={() => handleDelete(r.id)}
                          className="p-1.5 rounded-lg border border-border text-muted hover:text-rose-500"
                          title="Delete Version"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

