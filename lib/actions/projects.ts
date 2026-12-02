"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { deleteStorageAssetByUrlAction } from "@/lib/actions/storage";
import { revalidatePath } from "next/cache";
import { Project } from "@/lib/db/types";

export async function upsertProjectAction(
  projectData: Partial<Project>,
  previousCoverUrl?: string | null
) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  const title = projectData.title?.trim();
  const shortDescription = projectData.short_description?.trim();
  const fullDescription = projectData.full_description?.trim();

  if (!title || !shortDescription || !fullDescription) {
    return {
      success: false,
      error: "Project title, short description, and full description are required.",
    };
  }

  try {
    const supabase = await createClient();
    const isNew = !projectData.id;

    const slug =
      (projectData.slug
        ?.trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "") ||
        title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)+/g, "")) ||
      `project-${Date.now()}`;

    let previousSlug: string | null = null;
    if (!isNew) {
      const { data: existing } = await supabase
        .from("projects")
        .select("slug")
        .eq("id", projectData.id!)
        .maybeSingle();
      previousSlug = existing?.slug || null;
    }

    const payload = {
      title,
      slug,
      category: projectData.category || "Professional",
      short_description: shortDescription,
      full_description: fullDescription,
      cover_image_url: projectData.cover_image_url || null,
      gallery_images: (projectData.gallery_images || []).filter(Boolean),
      technologies: (projectData.technologies || []).filter(Boolean),
      features: (projectData.features || []).filter(Boolean),
      objective: projectData.objective?.trim() || null,
      github_url: projectData.github_url?.trim() || null,
      demo_url: projectData.demo_url?.trim() || null,
      dev_status: projectData.dev_status || "Completed",
      status: projectData.status || "published",
      is_featured: projectData.is_featured ?? false,
      display_order: projectData.display_order ?? 0,
      updated_at: new Date().toISOString(),
    };

    const result = isNew
      ? await supabase.from("projects").insert(payload).select().single()
      : await supabase
          .from("projects")
          .update(payload)
          .eq("id", projectData.id!)
          .select()
          .single();

    if (result.error) {
      return { success: false, error: result.error.message };
    }

    if (
      previousCoverUrl &&
      previousCoverUrl !== result.data?.cover_image_url
    ) {
      await deleteStorageAssetByUrlAction(previousCoverUrl);
    }

    await logAdminActivity(
      isNew ? "CREATE" : "UPDATE",
      "project",
      result.data?.id,
      { title, slug }
    );

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    if (previousSlug && previousSlug !== slug) {
      revalidatePath(`/projects/${previousSlug}`);
    }
    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");

    return { success: true, data: result.data as Project };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to save project." };
  }
}

export async function deleteProjectAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { data: existing } = await supabase
      .from("projects")
      .select("slug, cover_image_url, gallery_images")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    if (existing?.cover_image_url) {
      await deleteStorageAssetByUrlAction(existing.cover_image_url);
    }
    if (Array.isArray(existing?.gallery_images)) {
      for (const img of existing.gallery_images) {
        if (img && img !== existing.cover_image_url) {
          await deleteStorageAssetByUrlAction(img);
        }
      }
    }

    await logAdminActivity("DELETE", "project", id);

    revalidatePath("/");
    revalidatePath("/projects");
    if (existing?.slug) {
      revalidatePath(`/projects/${existing.slug}`);
    }
    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to delete project." };
  }
}

export async function toggleProjectPublishAction(
  id: string,
  currentStatus: string
) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const newStatus = currentStatus === "published" ? "draft" : "published";

    const { data, error } = await supabase
      .from("projects")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("slug")
      .single();

    if (error) return { success: false, error: error.message };

    await logAdminActivity(
      newStatus === "published" ? "PUBLISH" : "UNPUBLISH",
      "project",
      id
    );

    revalidatePath("/");
    revalidatePath("/projects");
    if (data?.slug) revalidatePath(`/projects/${data.slug}`);
    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");

    return { success: true, newStatus };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to update status." };
  }
}

export async function duplicateProjectAction(id: string) {
  if (!isSupabaseConfigured()) {
    return { success: false, error: "Database backend is not configured." };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: authError || "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { data: original, error: fetchError } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !original) {
      return { success: false, error: "Project not found." };
    }

    const { id: _id, created_at: _c, updated_at: _u, ...rest } = original;
    const newSlug = `${original.slug}-copy-${Date.now().toString().slice(-4)}`;
    const newTitle = `${original.title} (Copy)`;

    const { data, error: insertError } = await supabase
      .from("projects")
      .insert({
        ...rest,
        title: newTitle,
        slug: newSlug,
        status: "draft",
        is_featured: false,
      })
      .select()
      .single();

    if (insertError) return { success: false, error: insertError.message };

    await logAdminActivity("DUPLICATE", "project", data.id, { originalId: id });

    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");
    return { success: true, data: data as Project };
  } catch (error: any) {
    return { success: false, error: error?.message || "Failed to duplicate project." };
  }
}
