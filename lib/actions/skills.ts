"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Skill, SkillCategory } from "@/lib/db/types";

export async function upsertSkillAction(skillData: Partial<Skill>) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const name = skillData.name?.trim();
  if (!name) {
    return { success: false, error: "Skill name is required." };
  }
  if (!skillData.category_id) {
    return { success: false, error: "Please select a skill category." };
  }

  let proficiency: number | null | undefined = skillData.proficiency;
  if (proficiency !== undefined && proficiency !== null) {
    const parsed = Number(proficiency);
    if (Number.isNaN(parsed) || parsed < 0 || parsed > 100) {
      return {
        success: false,
        error: "Proficiency must be a number between 0 and 100.",
      };
    }
    proficiency = Math.round(parsed);
  }

  try {
    const supabase = await createClient();
    const isNew = !skillData.id;

    const basePayload: Record<string, any> = {
      category_id: skillData.category_id,
      name,
      icon: skillData.icon?.trim() || null,
      is_featured: skillData.is_featured ?? false,
      display_order: skillData.display_order ?? 0,
      is_enabled: skillData.is_enabled ?? true,
      updated_at: new Date().toISOString(),
    };

    const payloadWithProficiency =
      proficiency !== undefined ? { ...basePayload, proficiency } : basePayload;

    const runSave = async (payload: Record<string, any>) => {
      if (isNew) {
        return supabase.from("skills").insert(payload).select().single();
      }
      return supabase
        .from("skills")
        .update(payload)
        .eq("id", skillData.id!)
        .select()
        .single();
    };

    let result = await runSave(payloadWithProficiency);

    if (
      result.error &&
      result.error.message.toLowerCase().includes("proficiency") &&
      (proficiency === null || proficiency === undefined)
    ) {
      result = await runSave(basePayload);
    }

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "skill",
      result.data?.id,
      { name, proficiency }
    );

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/skills");
    revalidatePath("/resume");
    revalidatePath("/admin/skills");
    revalidatePath("/admin/dashboard");

    return { success: true, data: result.data as Skill };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save skill." };
  }
}

export async function deleteSkillAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("skills").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "skill", id);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/skills");
    revalidatePath("/resume");
    revalidatePath("/admin/skills");
    revalidatePath("/admin/dashboard");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete skill." };
  }
}

export async function toggleSkillStatusAction(id: string, isEnabled: boolean) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("skills")
      .update({ is_enabled: isEnabled, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) return { success: false, error: error.message };

    await logAdminActivity("TOGGLE_STATUS", "skill", id, { is_enabled: isEnabled });

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/skills");
    revalidatePath("/resume");
    revalidatePath("/admin/skills");
    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to update skill status." };
  }
}

export async function upsertSkillCategoryAction(catData: Partial<SkillCategory>) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const name = catData.name?.trim();
  if (!name) {
    return { success: false, error: "Category name is required." };
  }

  try {
    const supabase = await createClient();
    const isNew = !catData.id;
    const payload = {
      name,
      display_order: catData.display_order ?? 0,
    };

    const result = isNew
      ? await supabase.from("skill_categories").insert(payload).select().single()
      : await supabase
          .from("skill_categories")
          .update(payload)
          .eq("id", catData.id!)
          .select()
          .single();

    if (result.error) return { success: false, error: result.error.message };

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "skill_category",
      result.data?.id,
      { name }
    );

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/skills");
    revalidatePath("/admin/skills");
    revalidatePath("/admin/dashboard");

    return { success: true, data: result.data as SkillCategory };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save category." };
  }
}

export async function deleteSkillCategoryAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase
      .from("skill_categories")
      .delete()
      .eq("id", id);

    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "skill_category", id);

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/skills");
    revalidatePath("/resume");
    revalidatePath("/admin/skills");
    revalidatePath("/admin/dashboard");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete category." };
  }
}
