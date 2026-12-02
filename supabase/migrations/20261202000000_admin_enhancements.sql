-- ==============================================================================
-- SAFE ADDITIVE MIGRATION: ADMIN PANEL & PORTFOLIO ENHANCEMENTS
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
