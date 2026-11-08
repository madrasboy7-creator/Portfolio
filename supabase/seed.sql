-- ==============================================================================
-- THIRUKAILASH PORTFOLIO & ADMIN CMS INITIAL SEED DATA
-- seed.sql
-- ==============================================================================

-- 1. PROFILE
INSERT INTO public.profiles (
  id,
  full_name,
  title,
  bio,
  short_intro,
  location,
  email,
  brand_statement,
  avatar_url,
  hero_badge,
  availability_status
) VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'R.N. Thirukailash',
  'BCA Student | Front-End Developer | Full-Stack Developer',
  'Driven full-stack developer and BCA student passionate about engineering resilient, high-performance web applications and fluid digital experiences. Anchored by the martial arts philosophy of "Discipline Beyond Code," I bring rigorous problem-solving, structured design systems, and steadfast consistency to every software initiative.',
  'Building performant, accessible, and scalable digital solutions with modern web engineering and unyielding discipline.',
  'Chennai, Tamil Nadu, India',
  'thirukailashdevil@gmail.com',
  'Discipline Beyond Code',
  NULL, -- Fallback to dynamic monogram until photograph is uploaded
  'Available for Internships & Projects',
  'available'
) ON CONFLICT (id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  title = EXCLUDED.title,
  location = EXCLUDED.location,
  email = EXCLUDED.email;

-- 2. SKILL CATEGORIES
INSERT INTO public.skill_categories (id, name, display_order) VALUES
  ('c1000000-0000-0000-0000-000000000001', 'Frontend Development', 1),
  ('c1000000-0000-0000-0000-000000000002', 'Backend Development', 2),
  ('c1000000-0000-0000-0000-000000000003', 'Programming Languages', 3),
  ('c1000000-0000-0000-0000-000000000004', 'Frameworks & Libraries', 4),
  ('c1000000-0000-0000-0000-000000000005', 'Database Management', 5),
  ('c1000000-0000-0000-0000-000000000006', 'Development Tools', 6),
  ('c1000000-0000-0000-0000-000000000007', 'UI/UX Design', 7)
ON CONFLICT (id) DO NOTHING;

-- 3. SKILLS
INSERT INTO public.skills (category_id, name, icon, is_featured, display_order, is_enabled) VALUES
  -- Frontend
  ('c1000000-0000-0000-0000-000000000001', 'React.js', 'Atom', true, 1, true),
  ('c1000000-0000-0000-0000-000000000001', 'Next.js App Router', 'Globe', true, 2, true),
  ('c1000000-0000-0000-0000-000000000001', 'Tailwind CSS', 'Palette', true, 3, true),
  ('c1000000-0000-0000-0000-000000000001', 'HTML5 & Modern CSS3', 'Code2', false, 4, true),
  ('c1000000-0000-0000-0000-000000000001', 'Framer Motion', 'Sparkles', true, 5, true),
  
  -- Backend
  ('c1000000-0000-0000-0000-000000000002', 'Node.js', 'Server', true, 1, true),
  ('c1000000-0000-0000-0000-000000000002', 'Express.js', 'Workflow', false, 2, true),
  ('c1000000-0000-0000-0000-000000000002', 'RESTful API Architecture', 'Network', true, 3, true),
  ('c1000000-0000-0000-0000-000000000002', 'Authentication & SSR Security', 'ShieldCheck', true, 4, true),

  -- Programming Languages
  ('c1000000-0000-0000-0000-000000000003', 'TypeScript', 'FileCode', true, 1, true),
  ('c1000000-0000-0000-0000-000000000003', 'JavaScript (ES6+)', 'FileJson', true, 2, true),
  ('c1000000-0000-0000-0000-000000000003', 'SQL', 'Database', false, 3, true),
  ('c1000000-0000-0000-0000-000000000003', 'Python', 'Terminal', false, 4, true),

  -- Database Management
  ('c1000000-0000-0000-0000-000000000005', 'PostgreSQL', 'Database', true, 1, true),
  ('c1000000-0000-0000-0000-000000000005', 'Supabase', 'Zap', true, 2, true),
  ('c1000000-0000-0000-0000-000000000005', 'Database Modeling & RLS', 'Lock', false, 3, true),

  -- Development Tools
  ('c1000000-0000-0000-0000-000000000006', 'Git & GitHub', 'GitBranch', true, 1, true),
  ('c1000000-0000-0000-0000-000000000006', 'VS Code', 'Laptop', false, 2, true),
  ('c1000000-0000-0000-0000-000000000006', 'Postman', 'Send', false, 3, true),
  ('c1000000-0000-0000-0000-000000000006', 'Render Deployment', 'Cloud', true, 4, true),

  -- UI/UX Design
  ('c1000000-0000-0000-0000-000000000007', 'Figma Wireframing', 'Figma', false, 1, true),
  ('c1000000-0000-0000-0000-000000000007', 'Design Systems & Tokens', 'Component', false, 2, true)
ON CONFLICT DO NOTHING;

-- 4. PROJECTS
INSERT INTO public.projects (
  id,
  title,
  slug,
  category,
  short_description,
  full_description,
  cover_image_url,
  gallery_images,
  technologies,
  features,
  objective,
  github_url,
  demo_url,
  dev_status,
  status,
  is_featured,
  display_order
) VALUES
(
  'p0000000-0000-0000-0000-000000000001',
  'KOMS – Karate Organization Management System',
  'koms-karate-organization-management-system',
  'Professional',
  'A digital dojo management platform designed to simplify student registration, attendance tracking, fee management, and student record administration.',
  'KOMS (Karate Organization Management System) is an enterprise-grade digital dojo operations hub developed to modernize traditional martial arts school administration. The platform streamlines student admissions, monitors belt progression examinations, maintains historical attendance records, and automates fee schedule tracking. Built with data security and operational speed at its core, KOMS bridges traditional dojo culture with streamlined digital workflows.',
  'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80'
  ],
  ARRAY['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Supabase Auth'],
  ARRAY[
    'Student dojo registration and automated member profiles',
    'Kyū/Dan belt progression tracking and examination logs',
    'Attendance ledger with QR check-in support',
    'Subscription and fee management with automated invoice alerts',
    'Role-based permissions for instructors, administrators, and students'
  ],
  'Eliminate paper-heavy administrative bottlenecks for traditional martial arts academies while ensuring high record fidelity and real-time student analytics.',
  NULL,
  NULL,
  'Completed',
  'published',
  true,
  1
),
(
  'p0000000-0000-0000-0000-000000000002',
  'Route NH',
  'route-nh',
  'Professional',
  'A navigation-focused project designed to help users explore routes, access navigation information, and make journeys easier.',
  'Route NH is an intuitive route discovery and travel intelligence platform engineered to simplify inter-city and highway transit. Incorporating geo-mapping coordinates, landmark identification, and highway amenities indexing, the application gives drivers clarity on upcoming waypoints, tolls, rest areas, and emergency assistance hubs.',
  'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80'
  ],
  ARRAY['React', 'Mapbox GL', 'Node.js', 'Express', 'Tailwind CSS'],
  ARRAY[
    'Interactive highway route plotting with real-time waypoint estimation',
    'Comprehensive rest-stop, fuel, and charging station directory',
    'Offline route map downloads for remote highway corridors',
    'Emergency helpline integration and location beacon transmission'
  ],
  'Empower road travelers with actionable, distilled route guidance that prioritizes safety, convenience, and low-distraction usability.',
  NULL,
  NULL,
  'In Progress',
  'published',
  true,
  2
),
(
  'p0000000-0000-0000-0000-000000000003',
  'Zoloverse',
  'zoloverse',
  'Professional',
  'A digital services platform offering full-stack web development and UI/UX design services, with project showcases and service registration functionality.',
  'Zoloverse serves as the digital agency portfolio and client acquisition engine for modern creative digital solutions. Featuring immersive animations, high-converting service intake forms, and case-study breakdowns, Zoloverse acts as a streamlined agency front-desk connecting business owners directly to tailored development packages.',
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  ],
  ARRAY['Next.js', 'Framer Motion', 'Tailwind CSS', 'Supabase', 'Server Actions'],
  ARRAY[
    'Dynamic service catalog with transparent delivery deliverables',
    'Interactive client onboarding and design specification questionnaires',
    'Real-time booking and project consultation scheduler',
    'Rich interactive case-study presentations with before-after comparisons'
  ],
  'Deliver a high-trust agency platform that turns curious site visitors into qualified development and design consultations.',
  NULL,
  NULL,
  'Completed',
  'published',
  true,
  3
),
(
  'p0000000-0000-0000-0000-000000000004',
  'Lumina Soaps – E-Commerce Platform',
  'lumina-soaps-ecommerce',
  'Professional',
  'An e-commerce platform for a handmade soap brand, featuring product discovery and a smooth, user-friendly online shopping experience.',
  'Lumina Soaps is an artisanal e-commerce storefront dedicated to organic, handcrafted skincare products. The solution features sensory product storytelling, ingredient transparency filters, persistent cart state, and a friction-free checkout flow designed to showcase craft batch quality.',
  'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1200&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1200&q=80'
  ],
  ARRAY['Next.js', 'React', 'Tailwind CSS', 'Stripe', 'PostgreSQL'],
  ARRAY[
    'Clean aesthetic catalog with skin-type filtering and herbal ingredient matrices',
    'Animated quick-add cart drawer with live subtotal calculation',
    'Customer review submission with verified buyer indicators',
    'Responsive mobile checkout optimized for rapid payment completion'
  ],
  'Build an authentic, high-converting digital storefront that mirrors the serene, organic craftsmanship of artisan soap making.',
  NULL,
  NULL,
  'Completed',
  'published',
  true,
  4
),
(
  'p0000000-0000-0000-0000-000000000005',
  'Personal Expense Tracker',
  'personal-expense-tracker',
  'Personal',
  'A personal finance management application that helps users record daily expenses, organize transactions, track spending patterns, and manage budgets.',
  'Personal Expense Tracker is a responsive web application designed for personal fiscal awareness and budgeting hygiene. Built with interactive charting, categoric breakdown rings, and cashflow reports, it turns granular day-to-day transactions into clear, actionable financial intelligence.',
  'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80',
  ARRAY[
    'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80'
  ],
  ARRAY['React', 'TypeScript', 'Chart.js', 'Tailwind CSS', 'Supabase'],
  ARRAY[
    'Instant transaction recording with custom tags and recurring bill flags',
    'Interactive category distribution charts and monthly burn-rate analytics',
    'Custom threshold alerts for discretionary spending ceilings',
    'CSV export and automated monthly financial summaries'
  ],
  'Help users take command of their financial trajectory through disciplined, intuitive transaction tracking.',
  NULL,
  NULL,
  'Completed',
  'published',
  true,
  5
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description;

-- 5. EXPERIENCES
INSERT INTO public.experiences (
  id,
  position,
  organization,
  org_logo_url,
  employment_type,
  start_date,
  end_date,
  is_current,
  description,
  responsibilities,
  display_order,
  is_visible
) VALUES
(
  'e0000000-0000-0000-0000-000000000001',
  'Software Development Intern',
  'Zovial Imperium Private Limited',
  NULL,
  'Internship',
  'July 2026',
  'August 2026',
  false,
  'Contributed to core frontend and full-stack web modules, collaborating with cross-functional development teams on customer-facing interfaces and backend integrations.',
  ARRAY[
    'Engineered performant, responsive user interfaces adhering to strict brand design systems',
    'Integrated backend REST endpoints with optimized client-side state handling and caching',
    'Participated in code reviews, bug remediation, and automated cross-browser testing suites',
    'Documented component libraries and API interaction contracts for engineering team members'
  ],
  1,
  true
),
(
  'e0000000-0000-0000-0000-000000000002',
  'President – Coding Club',
  'Department of Computer Applications',
  NULL,
  'Leadership',
  'August 2025',
  'Present',
  true,
  'Leading the student developer community, spearheading technical workshops, coding bootcamps, and hackathon teams to foster engineering excellence across the department.',
  ARRAY[
    'Directing weekly technical workshops on modern web technologies, Git, and data structures',
    'Organized departmental hackathons and peer mentoring initiatives for junior developers',
    'Mentored 60+ students in full-stack project building and competitive programming fundamentals',
    'Coordinated guest seminars with industry engineering leaders and alumni'
  ],
  2,
  true
)
ON CONFLICT (id) DO UPDATE SET
  position = EXCLUDED.position,
  organization = EXCLUDED.organization;

-- 6. EDUCATION
INSERT INTO public.education (
  id,
  institution,
  degree,
  department,
  start_year,
  graduation_year,
  current_status,
  description,
  institution_logo_url,
  display_order,
  is_visible
) VALUES
(
  'd0000000-0000-0000-0000-000000000001',
  'Prince Shri Venkateshwara Arts and Science College',
  'Bachelor of Computer Applications (BCA)',
  'Department of Computer Applications',
  '2024',
  '2027',
  'Expected Graduation: 2027',
  'Comprehensive undergraduate curriculum covering software engineering, relational databases, data structures, algorithms, object-oriented programming, and web architectures.',
  NULL,
  1,
  true
)
ON CONFLICT (id) DO UPDATE SET
  institution = EXCLUDED.institution,
  degree = EXCLUDED.degree;

-- 7. ACHIEVEMENTS
INSERT INTO public.achievements (
  id,
  title,
  category,
  description,
  date,
  organization,
  certificate_url,
  photos,
  is_featured,
  display_order,
  is_visible
) VALUES
(
  'a1000000-0000-0000-0000-000000000001',
  '1st Dan Black Belt',
  'Martial Arts',
  'Awarded the coveted 1st Dan Black Belt in International Shorin-Ryu Karate after rigorous multi-year training, mastering traditional Katas, Kumite, and the disciplined mental fortitude that drives "Discipline Beyond Code."',
  '2024',
  'International Shorin-Ryu Karate Federation',
  NULL,
  ARRAY[]::TEXT[],
  true,
  1,
  true
),
(
  'a1000000-0000-0000-0000-000000000002',
  'Two-time State Championship Winner',
  'Martial Arts & Athletics',
  'Clinched Gold medal honors across two consecutive State-level Karate Tournaments, demonstrating peak tactical agility, competitive focus, and disciplined execution.',
  '2023 – 2024',
  'State Karate Championship Association',
  NULL,
  ARRAY[]::TEXT[],
  true,
  2,
  true
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  description = EXCLUDED.description;

-- 8. RESUMES
INSERT INTO public.resumes (
  id,
  title,
  file_url,
  file_size,
  version,
  is_active,
  is_visible
) VALUES (
  'r0000000-0000-0000-0000-000000000001',
  'R.N. Thirukailash – Professional Resume',
  '/resume/thirukailash-resume.pdf',
  '145 KB',
  '2026.1',
  true,
  true
)
ON CONFLICT (id) DO NOTHING;

-- 9. SOCIAL LINKS
INSERT INTO public.social_links (platform, url, icon, display_order, is_visible) VALUES
  ('GitHub', 'https://github.com/thirukailash', 'Github', 1, true),
  ('LinkedIn', 'https://linkedin.com/in/thirukailash', 'Linkedin', 2, true),
  ('Instagram', 'https://instagram.com/thirukailash', 'Instagram', 3, true),
  ('Facebook', 'https://facebook.com/thirukailash', 'Facebook', 4, true),
  ('Email', 'mailto:thirukailashdevil@gmail.com', 'Mail', 5, true)
ON CONFLICT DO NOTHING;

-- 10. SITE SETTINGS
INSERT INTO public.site_settings (key, value) VALUES
  ('branding', '{
    "site_name": "R.N. Thirukailash",
    "logo_text": "RT",
    "tagline": "Discipline Beyond Code",
    "footer_credit": "Designed & Engineered by R.N. Thirukailash. All rights reserved.",
    "favicon_url": "/favicon.ico"
  }'::jsonb),
  ('theme', '{
    "default_theme": "dark",
    "allow_theme_switch": true
  }'::jsonb),
  ('hero', '{
    "eyebrow": "DISCIPLINE BEYOND CODE",
    "title": "R.N. Thirukailash",
    "highlighted_phrase": "Full-Stack Developer & Martial Artist",
    "subtitle": "BCA Student crafting high-performance, resilient web solutions with precision, modern full-stack technologies, and unwavering discipline.",
    "cta_projects_label": "View Projects",
    "cta_resume_label": "Download Resume",
    "cta_contact_label": "Get in Touch"
  }'::jsonb),
  ('sections', '{
    "hero": { "enabled": true, "order": 1, "title": "Hero" },
    "about": { "enabled": true, "order": 2, "title": "About Me", "subtitle": "Philosophy, background, and dedication" },
    "featured_projects": { "enabled": true, "order": 3, "title": "Featured Projects", "subtitle": "Selected software systems and web engineering" },
    "skills": { "enabled": true, "order": 4, "title": "Technical Skills", "subtitle": "Engineering toolkit and domain proficiency" },
    "experience": { "enabled": true, "order": 5, "title": "Professional Experience", "subtitle": "Internships, community leadership, and roles" },
    "achievements": { "enabled": true, "order": 6, "title": "Achievements", "subtitle": "Black belt accolades & competitive triumphs" },
    "contact_cta": { "enabled": true, "order": 7, "title": "Let''s Build Something Exceptional", "subtitle": "Open for full-time opportunities, internships, and freelance projects" }
  }'::jsonb),
  ('seo', '{
    "meta_title": "R.N. Thirukailash – Developer Portfolio",
    "meta_description": "Official developer portfolio of R.N. Thirukailash — Full-Stack Developer, BCA Student, 1st Dan Black Belt. Chennai, India.",
    "keywords": "Thirukailash, Full-Stack Developer, React, Next.js, TypeScript, Chennai, BCA, Karate Black Belt"
  }'::jsonb)
ON CONFLICT (key) DO UPDATE SET
  value = EXCLUDED.value;

