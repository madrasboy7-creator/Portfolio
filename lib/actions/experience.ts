"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Experience } from "@/lib/db/types";

export async function upsertExperienceAction(expData: Partial<Experience>) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const position = expData.position?.trim();
  const organization = expData.organization?.trim();
  const startDate = expData.start_date?.trim();
  const description = expData.description?.trim();

  if (!position || !organization || !startDate || !description) {
    return {
      success: false,
      error: "Position, organization, start date, and description are required.",
    };
  }

  try {
    const supabase = await createClient();
    const isNew = !expData.id;

    const payload = {
      position,
      organization,
      org_logo_url: expData.org_logo_url || null,
      employment_type: expData.employment_type || "Internship",
      start_date: startDate,
      end_date: expData.is_current ? null : expData.end_date?.trim() || null,
      is_current: expData.is_current ?? false,
      description,
      responsibilities: (expData.responsibilities || []).filter(Boolean),
      display_order: expData.display_order ?? 0,
      is_visible: expData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    const result = isNew
      ? await supabase.from("experiences").insert(payload).select().single()
      : await supabase
          .from("experiences")
          .update(payload)
          .eq("id", expData.id!)
          .select()
          .single();

    if (result.error) return { success: false, error: result.error.message };

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "experience",
      result.data?.id,
      { position }
    );

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/experience");
    revalidatePath("/resume");
    revalidatePath("/admin/experience");
    revalidatePath("/admin/dashboard");
    return { success: true, data: result.data as Experience };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save experience." };
  }
}

export async function deleteExperienceAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "experience", id);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/experience");
    revalidatePath("/resume");
    revalidatePath("/admin/experience");
    revalidatePath("/admin/dashboard");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete experience." };
  }
}
