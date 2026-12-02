"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { deleteStorageAssetByUrlAction } from "@/lib/actions/storage";
import { revalidatePath } from "next/cache";
import { Resume } from "@/lib/db/types";

export async function upsertResumeAction(resumeData: Partial<Resume>) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  if (!resumeData.file_url) {
    return { success: false, error: "A resume file URL is required." };
  }

  try {
    const supabase = await createClient();
    const isNew = !resumeData.id;

    if (resumeData.is_active) {
      const { error: deactivateError } = await supabase
        .from("resumes")
        .update({ is_active: false })
        .neq("id", resumeData.id || "00000000-0000-0000-0000-000000000000");

      if (deactivateError) {
        return {
          success: false,
          error: `Failed to update existing active resume: ${deactivateError.message}`,
        };
      }
    }

    const payload = {
      title: resumeData.title?.trim() || "R.N. Thirukailash – Professional Resume",
      file_url: resumeData.file_url,
      file_size: resumeData.file_size || "PDF Document",
      version: resumeData.version?.trim() || "1.0",
      is_active: resumeData.is_active ?? true,
      is_visible: resumeData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    const result = isNew
      ? await supabase.from("resumes").insert(payload).select().single()
      : await supabase
          .from("resumes")
          .update(payload)
          .eq("id", resumeData.id!)
          .select()
          .single();

    if (result.error) return { success: false, error: result.error.message };

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "resume",
      result.data?.id,
      { title: payload.title, version: payload.version }
    );

    revalidatePath("/");
    revalidatePath("/resume");
    revalidatePath("/admin/resume");
    revalidatePath("/admin/dashboard");
    return { success: true, data: result.data as Resume };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save resume." };
  }
}

export async function setActiveResumeAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error: deactivateError } = await supabase
      .from("resumes")
      .update({ is_active: false })
      .neq("id", id);

    if (deactivateError) {
      return { success: false, error: deactivateError.message };
    }

    const { error } = await supabase
      .from("resumes")
      .update({ is_active: true, is_visible: true, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) return { success: false, error: error.message };

    await logAdminActivity("SET_ACTIVE", "resume", id);

    revalidatePath("/");
    revalidatePath("/resume");
    revalidatePath("/admin/resume");
    revalidatePath("/admin/dashboard");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to activate resume." };
  }
}

export async function deleteResumeAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { data: existing } = await supabase
      .from("resumes")
      .select("file_url, is_active")
      .eq("id", id)
      .maybeSingle();

    if (existing?.is_active) {
      return {
        success: false,
        error: "Cannot delete the currently active resume. Activate another version first.",
      };
    }

    const { error } = await supabase.from("resumes").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    if (existing?.file_url) {
      await deleteStorageAssetByUrlAction(existing.file_url);
    }

    await logAdminActivity("DELETE", "resume", id);

    revalidatePath("/");
    revalidatePath("/resume");
    revalidatePath("/admin/resume");
    revalidatePath("/admin/dashboard");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete resume." };
  }
}
