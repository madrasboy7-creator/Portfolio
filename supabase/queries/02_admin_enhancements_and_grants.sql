-- ==============================================================================
-- SAFE ADDITIVE MIGRATION: ADMIN PANEL, PERMISSIONS & PORTFOLIO ENHANCEMENTS
-- Migration: 20261202000000_admin_enhancements.sql
-- Preserves all existing tables and records.
-- ==============================================================================

-- 1. Add optional phone field to profiles for Contact & Profile CMS
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS phone TEXT;

-- 2. Add optional proficiency (0-100) to skills for Skills CMS
ALTER TABLE public.skills
  ADD COLUMN IF NOT EXISTS proficiency INT;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'skills_proficiency_range_check'
  ) THEN
    ALTER TABLE public.skills
      ADD CONSTRAINT skills_proficiency_range_check
      CHECK (proficiency IS NULL OR (proficiency >= 0 AND proficiency <= 100));
  END IF;
END $$;

-- 3. Grant required PostgreSQL table privileges (enforced by existing RLS policies)
GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Public read access (RLS filters visibility/published state)
GRANT SELECT ON public.profiles TO anon, authenticated;
GRANT SELECT ON public.skill_categories TO anon, authenticated;
GRANT SELECT ON public.skills TO anon, authenticated;
GRANT SELECT ON public.projects TO anon, authenticated;
GRANT SELECT ON public.project_images TO anon, authenticated;
GRANT SELECT ON public.experiences TO anon, authenticated;
GRANT SELECT ON public.education TO anon, authenticated;
GRANT SELECT ON public.achievements TO anon, authenticated;
GRANT SELECT ON public.resumes TO anon, authenticated;
GRANT SELECT ON public.social_links TO anon, authenticated;
GRANT SELECT ON public.site_settings TO anon, authenticated;

-- Authenticated admin CRUD privileges (strictly enforced by public.is_admin() RLS policies)
GRANT INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.skill_categories TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.skills TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.projects TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.project_images TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.experiences TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.education TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.achievements TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.resumes TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.social_links TO authenticated;
GRANT INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;

-- Contact messages: public insert, admin-only read/update/delete (via RLS)
GRANT INSERT ON public.contact_messages TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON public.contact_messages TO authenticated;

-- Admin tables: authenticated only (via is_admin() RLS)
GRANT SELECT, INSERT, UPDATE, DELETE ON public.admin_users TO authenticated;
GRANT SELECT, INSERT ON public.admin_activity_logs TO authenticated;

-- Ensure PostgREST refreshes schema cache
NOTIFY pgrst, 'reload schema';
