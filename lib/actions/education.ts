"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Education } from "@/lib/db/types";

export async function upsertEducationAction(eduData: Partial<Education>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const isNew = !eduData.id;

    const payload = {
      institution: eduData.institution?.trim(),
      degree: eduData.degree?.trim(),
      department: eduData.department?.trim() || null,
      start_year: eduData.start_year?.trim(),
      graduation_year: eduData.graduation_year?.trim(),
      current_status: eduData.current_status?.trim() || "Expected Graduation: 2027",
      description: eduData.description?.trim() || null,
      institution_logo_url: eduData.institution_logo_url || null,
      display_order: eduData.display_order ?? 0,
      is_visible: eduData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    let result;
    if (isNew) {
      result = await supabase.from("education").insert(payload).select().single();
      await logAdminActivity("CREATE", "education", result.data?.id, { institution: payload.institution });
    } else {
      result = await supabase.from("education").update(payload).eq("id", eduData.id!).select().single();
      await logAdminActivity("UPDATE", "education", eduData.id, { institution: payload.institution });
    }

    if (result.error) return { success: false, error: result.error.message };

    revalidatePath("/about");
    revalidatePath("/admin/education");
    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteEducationAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("education").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "education", id);

    revalidatePath("/about");
    revalidatePath("/admin/education");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

