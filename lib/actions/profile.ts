"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { deleteStorageAssetByUrlAction } from "@/lib/actions/storage";
import { revalidatePath } from "next/cache";
import { Profile } from "@/lib/db/types";

export async function updateProfileAction(
  profileData: Partial<Profile>,
  previousAvatarUrl?: string | null
) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const fullName = profileData.full_name?.trim();
  const title = profileData.title?.trim();
  const bio = profileData.bio?.trim();
  const shortIntro = profileData.short_intro?.trim();
  const location = profileData.location?.trim();
  const email = profileData.email?.trim();

  if (!fullName || !title || !bio || !shortIntro || !location || !email) {
    return { success: false, error: "All required profile fields must be filled in." };
  }

  try {
    const supabase = await createClient();

    const basePayload: Record<string, any> = {
      full_name: fullName,
      title,
      bio,
      short_intro: shortIntro,
      location,
      email,
      brand_statement: profileData.brand_statement?.trim() || "Discipline Beyond Code",
      avatar_url: profileData.avatar_url || null,
      hero_badge: profileData.hero_badge?.trim() || "Available for Opportunities",
      availability_status: profileData.availability_status || "available",
      updated_at: new Date().toISOString(),
    };

    const payloadWithPhone =
      profileData.phone !== undefined
        ? { ...basePayload, phone: profileData.phone?.trim() || null }
        : basePayload;

    const { data: existing, error: fetchError } = await supabase
      .from("profiles")
      .select("id")
      .limit(1)
      .maybeSingle();

    if (fetchError) {
      return { success: false, error: `Failed to read profile: ${fetchError.message}` };
    }

    const runSave = async (payload: Record<string, any>) => {
      if (existing?.id) {
        return supabase
          .from("profiles")
          .update(payload)
          .eq("id", existing.id)
          .select()
          .single();
      }
      return supabase.from("profiles").insert(payload).select().single();
    };

    let result = await runSave(payloadWithPhone);

    // If optional `phone` migration hasn't been applied yet and phone wasn't supplied, fall back cleanly
    if (
      result.error &&
      result.error.message.toLowerCase().includes("phone") &&
      !profileData.phone?.trim()
    ) {
      result = await runSave(basePayload);
    }

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    // Clean up replaced avatar only after DB persistence succeeds
    if (
      previousAvatarUrl &&
      previousAvatarUrl !== result.data?.avatar_url
    ) {
      await deleteStorageAssetByUrlAction(previousAvatarUrl);
    }

    await logAdminActivity("UPDATE", "profile", result.data?.id, {
      name: fullName,
    });

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/resume");
    revalidatePath("/contact");
    revalidatePath("/admin/profile");
    revalidatePath("/admin/dashboard");

    return { success: true, data: result.data as Profile };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save profile." };
  }
}

export async function updateProfileAvatarAction(
  avatarUrl: string | null,
  previousAvatarUrl?: string | null
) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { data: existing, error: fetchError } = await supabase
      .from("profiles")
      .select("id")
      .limit(1)
      .maybeSingle();

    if (fetchError) {
      return { success: false, error: `Failed to read profile: ${fetchError.message}` };
    }
    if (!existing?.id) {
      return {
        success: false,
        error: "Profile record does not exist yet. Fill out and save profile details first.",
      };
    }

    const { data, error } = await supabase
      .from("profiles")
      .update({
        avatar_url: avatarUrl,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id)
      .select()
      .single();

    if (error) {
      return { success: false, error: error.message };
    }

    if (previousAvatarUrl && previousAvatarUrl !== avatarUrl) {
      await deleteStorageAssetByUrlAction(previousAvatarUrl);
    }

    await logAdminActivity("UPDATE_AVATAR", "profile", existing.id, {
      has_avatar: Boolean(avatarUrl),
    });

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/resume");
    revalidatePath("/contact");
    revalidatePath("/admin/profile");
    revalidatePath("/admin/dashboard");

    return { success: true, data: data as Profile };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to update profile photograph.",
    };
  }
}
