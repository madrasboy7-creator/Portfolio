"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Resume } from "@/lib/db/types";

export async function upsertResumeAction(resumeData: Partial<Resume>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const isNew = !resumeData.id;

    // If marked active, unset all other active resumes
    if (resumeData.is_active) {
      await supabase.from("resumes").update({ is_active: false }).neq("id", resumeData.id || "00000000-0000-0000-0000-000000000000");
    }

    const payload = {
      title: resumeData.title?.trim() || "R.N. Thirukailash – Professional Resume",
      file_url: resumeData.file_url || "/resume/thirukailash-resume.pdf",
      file_size: resumeData.file_size || "150 KB",
      version: resumeData.version || "1.0",
      is_active: resumeData.is_active ?? true,
      is_visible: resumeData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    let result;
    if (isNew) {
      result = await supabase.from("resumes").insert(payload).select().single();
      await logAdminActivity("CREATE", "resume", result.data?.id, { title: payload.title, version: payload.version });
    } else {
      result = await supabase.from("resumes").update(payload).eq("id", resumeData.id!).select().single();
      await logAdminActivity("UPDATE", "resume", resumeData.id, { title: payload.title, version: payload.version });
    }

    if (result.error) return { success: false, error: result.error.message };

    revalidatePath("/resume");
    revalidatePath("/");
    revalidatePath("/admin/resume");
    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function setActiveResumeAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    // Deactivate all
    await supabase.from("resumes").update({ is_active: false }).neq("id", id);
    // Activate target
    const { error } = await supabase.from("resumes").update({ is_active: true }).eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("SET_ACTIVE", "resume", id);

    revalidatePath("/resume");
    revalidatePath("/");
    revalidatePath("/admin/resume");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteResumeAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("resumes").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "resume", id);

    revalidatePath("/resume");
    revalidatePath("/admin/resume");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

