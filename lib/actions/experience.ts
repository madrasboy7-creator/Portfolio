"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Experience } from "@/lib/db/types";

export async function upsertExperienceAction(expData: Partial<Experience>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const isNew = !expData.id;

    const payload = {
      position: expData.position?.trim(),
      organization: expData.organization?.trim(),
      org_logo_url: expData.org_logo_url || null,
      employment_type: expData.employment_type || "Internship",
      start_date: expData.start_date?.trim(),
      end_date: expData.is_current ? null : expData.end_date?.trim() || null,
      is_current: expData.is_current ?? false,
      description: expData.description?.trim(),
      responsibilities: expData.responsibilities || [],
      display_order: expData.display_order ?? 0,
      is_visible: expData.is_visible ?? true,
      updated_at: new Date().toISOString(),
    };

    let result;
    if (isNew) {
      result = await supabase.from("experiences").insert(payload).select().single();
      await logAdminActivity("CREATE", "experience", result.data?.id, { position: payload.position });
    } else {
      result = await supabase.from("experiences").update(payload).eq("id", expData.id!).select().single();
      await logAdminActivity("UPDATE", "experience", expData.id, { position: payload.position });
    }

    if (result.error) return { success: false, error: result.error.message };

    revalidatePath("/");
    revalidatePath("/experience");
    revalidatePath("/admin/experience");
    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteExperienceAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("experiences").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "experience", id);

    revalidatePath("/");
    revalidatePath("/experience");
    revalidatePath("/admin/experience");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

