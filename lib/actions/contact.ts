"use server";

import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { headers } from "next/headers";

export async function submitContactFormAction(formData: FormData) {
  const honeypot = formData.get("company_website");
  if (honeypot) {
    return { success: true, message: "Message sent successfully." };
  }

  const fullName = (formData.get("full_name") as string)?.trim();
  const email = (formData.get("email") as string)?.trim();
  const subject = (formData.get("subject") as string)?.trim();
  const message = (formData.get("message") as string)?.trim();

  if (!fullName || fullName.length < 2) {
    return {
      success: false,
      error: "Please enter your full name (at least 2 characters).",
    };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, error: "Please provide a valid email address." };
  }
  if (!subject || subject.length < 3) {
    return { success: false, error: "Please provide a subject line." };
  }
  if (!message || message.length < 10) {
    return {
      success: false,
      error: "Please provide a message with at least 10 characters.",
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      success: false,
      error:
        "Contact database is not configured yet. Please email directly instead.",
    };
  }

  try {
    const headerList = await headers();
    const userAgent = headerList.get("user-agent") || null;
    const ipAddress =
      headerList.get("x-forwarded-for") || headerList.get("x-real-ip") || null;

    const supabase = await createClient();
    const { error } = await supabase.from("contact_messages").insert({
      full_name: fullName,
      email,
      subject,
      message,
      status: "unread",
      ip_address: ipAddress,
      user_agent: userAgent,
    });

    if (error) {
      console.error("Supabase contact insert error:", error);
      return {
        success: false,
        error: `Could not deliver message: ${error.message}`,
      };
    }

    return {
      success: true,
      message:
        "Thank you for reaching out! Your message has been delivered directly to Thirukailash.",
    };
  } catch (error: any) {
    console.error("Contact submission error:", error);
    return {
      success: false,
      error: error?.message || "Failed to send message. Please try again later.",
    };
  }
}
