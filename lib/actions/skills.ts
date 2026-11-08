"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Skill } from "@/lib/db/types";

export async function upsertSkillAction(skillData: Partial<Skill>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const isNew = !skillData.id;

    const payload = {
      category_id: skillData.category_id,
      name: skillData.name?.trim(),
      icon: skillData.icon || null,
      is_featured: skillData.is_featured ?? false,
      display_order: skillData.display_order ?? 0,
      is_enabled: skillData.is_enabled ?? true,
      updated_at: new Date().toISOString(),
    };

    let result;
    if (isNew) {
      result = await supabase.from("skills").insert(payload).select().single();
      await logAdminActivity("CREATE", "skill", result.data?.id, { name: payload.name });
    } else {
      result = await supabase.from("skills").update(payload).eq("id", skillData.id!).select().single();
      await logAdminActivity("UPDATE", "skill", skillData.id, { name: payload.name });
    }

    if (result.error) return { success: false, error: result.error.message };

    revalidatePath("/");
    revalidatePath("/skills");
    revalidatePath("/admin/skills");
    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteSkillAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "skill", id);

    revalidatePath("/");
    revalidatePath("/skills");
    revalidatePath("/admin/skills");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function toggleSkillStatusAction(id: string, isEnabled: boolean) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("skills")
      .update({ is_enabled: isEnabled, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) return { success: false, error: error.message };

    revalidatePath("/");
    revalidatePath("/skills");
    revalidatePath("/admin/skills");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

