"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Profile } from "@/lib/db/types";

export async function updateProfileAction(profileData: Partial<Profile>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();

    const payload = {
      full_name: profileData.full_name?.trim(),
      title: profileData.title?.trim(),
      bio: profileData.bio?.trim(),
      short_intro: profileData.short_intro?.trim(),
      location: profileData.location?.trim(),
      email: profileData.email?.trim(),
      brand_statement: profileData.brand_statement?.trim() || "Discipline Beyond Code",
      avatar_url: profileData.avatar_url || null,
      hero_badge: profileData.hero_badge || "Available for Opportunities",
      availability_status: profileData.availability_status || "available",
      updated_at: new Date().toISOString(),
    };

    // If profile exists, update; otherwise insert
    const { data: existing } = await supabase.from("profiles").select("id").limit(1).maybeSingle();

    let result;
    if (existing?.id) {
      result = await supabase.from("profiles").update(payload).eq("id", existing.id).select().single();
    } else {
      result = await supabase.from("profiles").insert(payload).select().single();
    }

    if (result.error) return { success: false, error: result.error.message };

    await logAdminActivity("UPDATE", "profile", result.data?.id, { name: payload.full_name });

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/admin/profile");
    revalidatePath("/admin/dashboard");

    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

