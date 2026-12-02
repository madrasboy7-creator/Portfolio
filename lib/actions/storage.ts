"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { checkIsAdmin } from "@/lib/supabase/admin";

const IMAGE_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/avif",
]);

const PDF_MIME_TYPES = new Set(["application/pdf"]);

export async function uploadAssetAction(formData: FormData) {
  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error: "Supabase storage is not configured. Check .env.local.",
    };
  }

  const { isAdmin, error: authError } = await checkIsAdmin();
  if (!isAdmin) {
    return { success: false, error: authError || "Unauthorized access." };
  }

  const file = formData.get("file") as File | null;
  const folder = ((formData.get("folder") as string) || "uploads").replace(
    /[^a-zA-Z0-9_-]/g,
    ""
  );

  if (!file || file.size === 0) {
    return { success: false, error: "No file selected." };
  }

  if (file.size > 10 * 1024 * 1024) {
    return { success: false, error: "File exceeds the 10MB size limit." };
  }

  const isResumeFolder = folder === "resumes";
  const lowerName = file.name.toLowerCase();

  if (isResumeFolder) {
    const validPdf =
      PDF_MIME_TYPES.has(file.type) || lowerName.endsWith(".pdf");
    if (!validPdf) {
      return {
        success: false,
        error: "Invalid file type. Only PDF documents are allowed for resumes.",
      };
    }
  } else {
    const validImage =
      IMAGE_MIME_TYPES.has(file.type) ||
      /\.(png|jpe?g|webp|gif|svg|avif)$/.test(lowerName);
    if (!validImage) {
      return {
        success: false,
        error:
          "Invalid file type. Please upload a PNG, JPG, WEBP, GIF, SVG, or AVIF image.",
      };
    }
  }

  try {
    const supabase = await createClient();
    const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filePath = `${folder}/${Date.now()}_${cleanFileName}`;

    const buffer = Buffer.from(await file.arrayBuffer());
    const contentType =
      file.type || (isResumeFolder ? "application/pdf" : "image/jpeg");

    const { error } = await supabase.storage
      .from("portfolio-public")
      .upload(filePath, buffer, {
        contentType,
        upsert: false,
      });

    if (error) {
      return { success: false, error: `Storage upload failed: ${error.message}` };
    }

    const { data: publicUrlData } = supabase.storage
      .from("portfolio-public")
      .getPublicUrl(filePath);

    return {
      success: true,
      url: publicUrlData.publicUrl,
      path: filePath,
    };
  } catch (error: any) {
    return {
      success: false,
      error: error?.message || "Failed to upload file to storage.",
    };
  }
}

/**
 * Safely deletes a previously uploaded file from the `portfolio-public` bucket
 * using its public URL. Intended to be called ONLY after the replacement DB write
 * succeeds so old files are never lost if a save fails.
 */
export async function deleteStorageAssetByUrlAction(publicUrl: string | null | undefined) {
  if (!publicUrl || !isSupabaseConfigured()) return { success: false };

  const marker = "/storage/v1/object/public/portfolio-public/";
  const idx = publicUrl.indexOf(marker);
  if (idx === -1) return { success: false };

  const { isAdmin } = await checkIsAdmin();
  if (!isAdmin) return { success: false };

  const objectPath = decodeURIComponent(publicUrl.slice(idx + marker.length));
  if (!objectPath) return { success: false };

  try {
    const supabase = await createClient();
    const { error } = await supabase.storage
      .from("portfolio-public")
      .remove([objectPath]);

    if (error) {
      console.error("Failed to remove old storage asset:", error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (error: any) {
    console.error("Error removing old storage asset:", error);
    return { success: false, error: error?.message };
  }
}
