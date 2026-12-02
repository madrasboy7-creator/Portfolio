import React from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { ContactMessage } from "@/lib/db/types";
import { MessagesManager } from "@/components/admin/MessagesManager";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  await requireAdminOrRedirect();
  let messages: ContactMessage[] = [];

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });

      if (data) {
        messages = data as ContactMessage[];
      }
    } catch {
      messages = [];
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Contact Form Inquiries &amp; Messages
        </h2>
        <p className="text-xs text-muted">
          Review incoming visitor requests, manage reply states, archive correspondence, and filter submissions.
        </p>
      </div>

      <MessagesManager initialMessages={messages} />
    </div>
  );
}
