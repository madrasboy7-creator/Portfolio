import React from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { requireAdminOrRedirect } from "@/lib/supabase/admin";
import { AdminActivityLog } from "@/lib/db/types";
import { History } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminActivityLogsPage() {
  await requireAdminOrRedirect();
  let logs: AdminActivityLog[] = [];

  if (isSupabaseConfigured()) {
    try {
      const supabase = await createClient();
      const { data } = await supabase
        .from("admin_activity_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50);

      if (data) logs = data as AdminActivityLog[];
    } catch {
      logs = [];
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border pb-4">
        <h2 className="text-xl font-black text-foreground">
          Administrative Activity Audit Logs
        </h2>
        <p className="text-xs text-muted">
          Immutable audit trail of administrator sign-ins, content modifications, creations, and deletions.
        </p>
      </div>

      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        {logs.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-muted-background border-b border-border text-muted font-mono uppercase text-[10px]">
                <tr>
                  <th className="px-4 py-3">Timestamp</th>
                  <th className="px-4 py-3">Action</th>
                  <th className="px-4 py-3">Entity Type</th>
                  <th className="px-4 py-3">Target ID</th>
                  <th className="px-4 py-3">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {logs.map((log) => (
                  <tr key={log.id} className="hover:bg-muted-background/40">
                    <td className="px-4 py-3 font-mono text-muted whitespace-nowrap">
                      {new Date(log.created_at).toLocaleString()}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold font-mono bg-sky-500/10 text-sky-400 border border-sky-500/20">
                        {log.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-foreground font-semibold">
                      {log.entity_type}
                    </td>
                    <td className="px-4 py-3 font-mono text-muted text-[11px] truncate max-w-[150px]">
                      {log.entity_id || "—"}
                    </td>
                    <td className="px-4 py-3 font-mono text-muted text-[11px] truncate max-w-xs">
                      {JSON.stringify(log.details || {})}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-16 text-center text-xs text-muted space-y-2">
            <History className="w-8 h-8 mx-auto text-muted/50" />
            <p>No activity records logged yet. Operations will be recorded here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
