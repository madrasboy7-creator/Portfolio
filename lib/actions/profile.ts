"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { deleteStorageAssetByUrlAction } from "@/lib/actions/storage";
import { revalidatePath } from "next/cache";
import { Profile } from "@/lib/db/types";

export async function updateProfileAction(
  profileData: Partial<Profile>,
  previousAvatarUrl?: string | null,
  previousAboutAvatarUrl?: string | null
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

    const fullPayload: Record<string, any> = { ...basePayload };
    if (profileData.phone !== undefined) {
      fullPayload.phone = profileData.phone?.trim() || null;
    }
    if (profileData.about_avatar_url !== undefined) {
      fullPayload.about_avatar_url = profileData.about_avatar_url || null;
    }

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

    let result = await runSave(fullPayload);

    // Gracefully retry without optional migration columns if not yet applied and unused
    if (result.error) {
      const msg = result.error.message.toLowerCase();
      const retryPayload = { ...fullPayload };
      let shouldRetry = false;

      if (msg.includes("phone") && !profileData.phone?.trim()) {
        delete retryPayload.phone;
        shouldRetry = true;
      }
      if (msg.includes("about_avatar_url") && !profileData.about_avatar_url) {
        delete retryPayload.about_avatar_url;
        shouldRetry = true;
      }

      if (shouldRetry) {
        result = await runSave(retryPayload);
      }
    }

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    if (previousAvatarUrl && previousAvatarUrl !== result.data?.avatar_url) {
      await deleteStorageAssetByUrlAction(previousAvatarUrl);
    }
    if (
      previousAboutAvatarUrl &&
      previousAboutAvatarUrl !== result.data?.about_avatar_url
    ) {
      await deleteStorageAssetByUrlAction(previousAboutAvatarUrl);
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
  previousAvatarUrl?: string | null,
  target: "home" | "about" = "home"
) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const column = target === "about" ? "about_avatar_url" : "avatar_url";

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
        [column]: avatarUrl,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existing.id)
      .select()
      .single();

    if (error) {
      if (
        target === "about" &&
        error.message.toLowerCase().includes("about_avatar_url")
      ) {
        return {
          success: false,
          error:
            "Database column 'about_avatar_url' is missing. Run supabase/queries/05_add_about_avatar.sql in Supabase SQL Editor first.",
        };
      }
      return { success: false, error: error.message };
    }

    if (previousAvatarUrl && previousAvatarUrl !== avatarUrl) {
      await deleteStorageAssetByUrlAction(previousAvatarUrl);
    }

    await logAdminActivity(
      target === "about" ? "UPDATE_ABOUT_AVATAR" : "UPDATE_AVATAR",
      "profile",
      existing.id,
      { target, has_avatar: Boolean(avatarUrl) }
    );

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
