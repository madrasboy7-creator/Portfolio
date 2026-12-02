"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ContactMessage } from "@/lib/db/types";
import {
  updateMessageStatusAction,
  deleteMessageAction,
} from "@/lib/actions/messages";
import {
  Mail,
  Reply,
  Archive,
  Trash2,
  Search,
  X,
  Eye,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

export function MessagesManager({
  initialMessages,
}: {
  initialMessages: ContactMessage[];
}) {
  const router = useRouter();
  const [messages, setMessages] = useState<ContactMessage[]>(initialMessages);
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [activeMessage, setActiveMessage] = useState<ContactMessage | null>(
    null
  );
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const filtered = messages.filter((msg) => {
    const matchStatus = filterStatus === "all" || msg.status === filterStatus;
    const matchQuery =
      msg.full_name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      msg.subject.toLowerCase().includes(search.toLowerCase()) ||
      msg.message.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchQuery;
  });

  async function handleStatusChange(
    id: string,
    newStatus: "unread" | "read" | "replied" | "archived"
  ) {
    if (loading) return;
    setLoading(true);
    setFeedback(null);
    try {
      const res = await updateMessageStatusAction(id, newStatus);
      if (res.success) {
        setMessages((prev) =>
          prev.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
        );
        if (activeMessage && activeMessage.id === id) {
          setActiveMessage({ ...activeMessage, status: newStatus });
        }
        setFeedback({
          type: "success",
          text: `Message status updated to "${newStatus}".`,
        });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to update message status.",
        });
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (loading) return;
    if (!confirm("Permanently delete this message?")) return;

    setLoading(true);
    setFeedback(null);
    try {
      const res = await deleteMessageAction(id);
      if (res.success) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
        if (activeMessage?.id === id) setActiveMessage(null);
        setFeedback({ type: "success", text: "Message deleted." });
        router.refresh();
      } else {
        setFeedback({
          type: "error",
          text: res.error || "Failed to delete message.",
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

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl border border-border bg-card/60 backdrop-blur-md">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          {["all", "unread", "read", "replied", "archived"].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize whitespace-nowrap ${
                filterStatus === st
                  ? "bg-primary text-primary-foreground"
                  : "text-muted hover:text-foreground hover:bg-muted-background"
              }`}
            >
              {st} (
              {st === "all"
                ? messages.length
                : messages.filter((m) => m.status === st).length}
              )
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search inquiries..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-border bg-background text-xs text-foreground"
          />
        </div>
      </div>

      {/* Messages List */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        {filtered.length > 0 ? (
          <div className="divide-y divide-border">
            {filtered.map((msg) => (
              <div
                key={msg.id}
                className={`p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-muted-background/40 transition-colors ${
                  msg.status === "unread" ? "bg-sky-500/5 font-semibold" : ""
                }`}
              >
                <div
                  onClick={() => {
                    setActiveMessage(msg);
                    if (msg.status === "unread")
                      handleStatusChange(msg.id, "read");
                  }}
                  className="space-y-1 cursor-pointer flex-1 min-w-0"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-semibold rounded-full uppercase border ${
                        msg.status === "unread"
                          ? "bg-rose-500/10 text-rose-500 border-rose-500/30"
                          : msg.status === "replied"
                          ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/30"
                          : "bg-muted-background text-muted border-border"
                      }`}
                    >
                      {msg.status}
                    </span>
                    <span className="font-bold text-sm text-foreground truncate">
                      {msg.full_name}
                    </span>
                    <span className="text-xs text-muted truncate">
                      &lt;{msg.email}&gt;
                    </span>
                  </div>

                  <h4 className="text-xs sm:text-sm font-semibold text-foreground truncate">
                    {msg.subject}
                  </h4>
                  <p className="text-xs text-muted line-clamp-1">
                    {msg.message}
                  </p>
                </div>

                <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                  <span className="text-[11px] font-mono text-muted mr-2 hidden md:inline-block">
                    {new Date(msg.created_at).toLocaleDateString()}
                  </span>

                  <button
                    onClick={() => {
                      setActiveMessage(msg);
                      if (msg.status === "unread")
                        handleStatusChange(msg.id, "read");
                    }}
                    disabled={loading}
                    className="p-1.5 rounded-lg border border-border text-muted hover:text-primary disabled:opacity-50"
                    title="View Message"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleStatusChange(msg.id, "replied")}
                    disabled={loading}
                    className="p-1.5 rounded-lg border border-border text-muted hover:text-emerald-500 disabled:opacity-50"
                    title="Mark as Replied"
                  >
                    <Reply className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleStatusChange(msg.id, "archived")}
                    disabled={loading}
                    className="p-1.5 rounded-lg border border-border text-muted hover:text-foreground disabled:opacity-50"
                    title="Archive Message"
                  >
                    <Archive className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => handleDelete(msg.id)}
                    disabled={loading}
                    className="p-1.5 rounded-lg border border-border text-muted hover:text-rose-500 disabled:opacity-50"
                    title="Delete Message"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-xs text-muted space-y-2">
            <Mail className="w-8 h-8 mx-auto text-muted/50" />
            <p>No messages match the current status filter.</p>
          </div>
        )}
      </div>

      {/* Message Detail Modal */}
      {activeMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setActiveMessage(null)}
              className="absolute top-5 right-5 p-2 rounded-xl border border-border text-muted hover:text-foreground"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-3 border-b border-border pb-4">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full uppercase bg-primary/10 text-primary">
                  Status: {activeMessage.status}
                </span>
                <span className="text-xs font-mono text-muted">
                  Received:{" "}
                  {new Date(activeMessage.created_at).toLocaleString()}
                </span>
              </div>

              <h2 className="text-xl font-bold text-foreground">
                {activeMessage.subject}
              </h2>

              <div className="text-xs text-muted flex flex-wrap gap-4 pt-1 font-mono">
                <span>
                  From: <strong>{activeMessage.full_name}</strong>
                </span>
                <span>
                  Email:{" "}
                  <a
                    href={`mailto:${activeMessage.email}`}
                    className="text-primary hover:underline"
                  >
                    {activeMessage.email}
                  </a>
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-muted-background/40 border border-border text-sm text-foreground/90 whitespace-pre-wrap leading-relaxed">
              {activeMessage.message}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    handleStatusChange(activeMessage.id, "replied")
                  }
                  disabled={loading}
                  className="px-3 py-1.5 rounded-xl border border-border text-xs font-semibold text-emerald-500 hover:bg-emerald-500/10 disabled:opacity-50"
                >
                  Mark Replied
                </button>
                <button
                  onClick={() =>
                    handleStatusChange(activeMessage.id, "archived")
                  }
                  disabled={loading}
                  className="px-3 py-1.5 rounded-xl border border-border text-xs font-semibold text-muted hover:text-foreground disabled:opacity-50"
                >
                  Archive
                </button>
                <button
                  onClick={() => handleDelete(activeMessage.id)}
                  disabled={loading}
                  className="px-3 py-1.5 rounded-xl border border-border text-xs font-semibold text-rose-500 hover:bg-rose-500/10 disabled:opacity-50"
                >
                  Delete
                </button>
              </div>

              <a
                href={`mailto:${activeMessage.email}?subject=Re: ${encodeURIComponent(
                  activeMessage.subject
                )}`}
                className="px-5 py-2 rounded-xl bg-primary text-primary-foreground font-semibold text-xs hover:bg-primary-hover shadow-sm"
              >
                Reply via Email Client
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
