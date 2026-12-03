-- ==============================================================================
-- 05_add_about_avatar.sql
-- Adds an independent photograph column for the About Me section so Home
-- (avatar_url) and About Me (about_avatar_url) use separate images.
-- ==============================================================================

ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS about_avatar_url TEXT;

NOTIFY pgrst, 'reload schema';
