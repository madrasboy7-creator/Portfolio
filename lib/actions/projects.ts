"use server";

import { createClient } from "@/lib/supabase/server";
import { checkIsAdmin, logAdminActivity } from "@/lib/supabase/admin";
import { revalidatePath } from "next/cache";
import { Project } from "@/lib/db/types";

export async function upsertProjectAction(projectData: Partial<Project>) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const isNew = !projectData.id;

    // Generate or clean slug
    const title = projectData.title?.trim() || "Untitled Project";
    const slug = (projectData.slug?.trim() || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")) || `project-${Date.now()}`;

    const payload = {
      title,
      slug,
      category: projectData.category || "Professional",
      short_description: projectData.short_description || "",
      full_description: projectData.full_description || "",
      cover_image_url: projectData.cover_image_url || null,
      gallery_images: projectData.gallery_images || [],
      technologies: projectData.technologies || [],
      features: projectData.features || [],
      objective: projectData.objective || null,
      github_url: projectData.github_url?.trim() || null,
      demo_url: projectData.demo_url?.trim() || null,
      dev_status: projectData.dev_status || "Completed",
      status: projectData.status || "published",
      is_featured: projectData.is_featured ?? false,
      display_order: projectData.display_order ?? 0,
      updated_at: new Date().toISOString(),
    };

    let result;
    if (isNew) {
      result = await supabase.from("projects").insert(payload).select().single();
      await logAdminActivity("CREATE", "project", result.data?.id, { title });
    } else {
      result = await supabase.from("projects").update(payload).eq("id", projectData.id!).select().single();
      await logAdminActivity("UPDATE", "project", projectData.id, { title });
    }

    if (result.error) return { success: false, error: result.error.message };

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath(`/projects/${slug}`);
    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");

    return { success: true, data: result.data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function deleteProjectAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return { success: false, error: error.message };

    await logAdminActivity("DELETE", "project", id);

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/admin/projects");
    revalidatePath("/admin/dashboard");

    return { success: true };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function toggleProjectPublishAction(id: string, currentStatus: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const newStatus = currentStatus === "published" ? "draft" : "published";

    const { error } = await supabase
      .from("projects")
      .update({ status: newStatus, updated_at: new Date().toISOString() })
      .eq("id", id);

    if (error) return { success: false, error: error.message };

    await logAdminActivity(newStatus === "published" ? "PUBLISH" : "UNPUBLISH", "project", id);

    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/admin/projects");
    return { success: true, newStatus };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

export async function duplicateProjectAction(id: string) {
  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false, error: "Unauthorized access." };

  try {
    const supabase = await createClient();
    const { data: original, error: fetchError } = await supabase
      .from("projects")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !original) return { success: false, error: "Project not found." };

    const { id: _, created_at: __, updated_at: ___, ...rest } = original;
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
    return { success: true, data };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

