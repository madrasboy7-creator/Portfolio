"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Education } from "@/lib/db/types";

export async function upsertEducationAction(eduData: Partial<Education>) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const institution = eduData.institution?.trim();
  const degree = eduData.degree?.trim();
  const startYear = eduData.start_year?.trim();
  const graduationYear = eduData.graduation_year?.trim();

  if (!institution || !degree || !startYear || !graduationYear) {
    return {
      success: false,
      error: "Degree, institution, start year, and graduation year are required.",
    };
  }

  try {
    const supabase = await createClient();
    const isNew = !eduData.id;

    const payload = {
      institution,
      degree,
      department: eduData.department?.trim() || null,
      start_year: startYear,
      graduation_year: graduationYear,
      current_status:
        eduData.current_status?.trim() || "Expected Graduation: 2027",
      description: eduData.description?.trim() || null,
      institution_logo_url: eduData.institution_logo_url || null,
      display_order: eduData.display_order ?? 0,
      is_visible: eduData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    const result = isNew
      ? await supabase.from("education").insert(payload).select().single()
      : await supabase
          .from("education")
          .update(payload)
          .eq("id", eduData.id!)
          .select()
          .single();

    if (result.error) return { success: false, error: result.error.message };

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "education",
      result.data?.id,
      { institution }
    );

    revalidatePath("/about");
    revalidatePath("/resume");
    revalidatePath("/admin/education");
    revalidatePath("/admin/dashboard");
    return { success: true, data: result.data as Education };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save education record." };
  }
}

export async function deleteEducationAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("education").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "education", id);

    revalidatePath("/about");
    revalidatePath("/resume");
    revalidatePath("/admin/education");
    revalidatePath("/admin/dashboard");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete education record." };
  }
}
