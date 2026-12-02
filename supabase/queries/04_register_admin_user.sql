-- ==============================================================================
-- 04_register_admin_user.sql
-- Registers the authenticated Supabase user in public.admin_users as 'admin'.
-- Prerequisite: Create the user first in Supabase Dashboard -> Authentication -> Users.
-- ==============================================================================

INSERT INTO public.admin_users (id, email, role)
SELECT id, email, 'admin'
FROM auth.users
WHERE email = 'thirukailashdevil@gmail.com'
ON CONFLICT (id) DO UPDATE SET role = 'admin';
