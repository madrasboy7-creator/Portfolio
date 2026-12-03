import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import {
  Profile,
  Project,
  Skill,
  SkillCategory,
  Experience,
  Education,
  Achievement,
  Resume,
  SocialLink,
  SiteSettings,
  ContactMessage,
  DashboardStats,
  AdminActivityLog,
} from "./types";

// ==========================================
// FALLBACK SEED DATA (Used when DB uninitialized)
// ==========================================
export const DEFAULT_PROFILE: Profile = {
  id: "a0000000-0000-0000-0000-000000000001",
  full_name: "R.N. Thirukailash",
  title: "BCA Student | Front-End Developer | Full-Stack Developer",
  bio: 'Driven full-stack developer and BCA student passionate about engineering resilient, high-performance web applications and fluid digital experiences. Anchored by the martial arts philosophy of "Discipline Beyond Code," I bring rigorous problem-solving, structured design systems, and steadfast consistency to every software initiative.',
  short_intro: "Building performant, accessible, and scalable digital solutions with modern web engineering and unyielding discipline.",
  location: "Chennai, Tamil Nadu, India",
  email: "thirukailashdevil@gmail.com",
  brand_statement: "Discipline Beyond Code",
  avatar_url: null,
  about_avatar_url: null,
  hero_badge: "Available for Internships & Projects",
  availability_status: "available",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "p0000000-0000-0000-0000-000000000001",
    title: "KOMS – Karate Organization Management System",
    slug: "koms-karate-organization-management-system",
    category: "Professional",
    short_description: "A digital dojo management platform designed to simplify student registration, attendance tracking, fee management, and student record administration.",
    full_description: "KOMS (Karate Organization Management System) is an enterprise-grade digital dojo operations hub developed to modernize traditional martial arts school administration. The platform streamlines student admissions, monitors belt progression examinations, maintains historical attendance records, and automates fee schedule tracking. Built with data security and operational speed at its core, KOMS bridges traditional dojo culture with streamlined digital workflows.",
    cover_image_url: "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200&q=80",
    gallery_images: [
      "https://images.unsplash.com/photo-1555597673-b21d5c935865?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80"
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Supabase Auth"],
    features: [
      "Student dojo registration and automated member profiles",
      "Kyū/Dan belt progression tracking and examination logs",
      "Attendance ledger with QR check-in support",
      "Subscription and fee management with automated invoice alerts",
      "Role-based permissions for instructors, administrators, and students"
    ],
    objective: "Eliminate paper-heavy administrative bottlenecks for traditional martial arts academies while ensuring high record fidelity and real-time student analytics.",
    github_url: null,
    demo_url: null,
    dev_status: "Completed",
    status: "published",
    is_featured: true,
    display_order: 1,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p0000000-0000-0000-0000-000000000002",
    title: "Route NH",
    slug: "route-nh",
    category: "Professional",
    short_description: "A navigation-focused project designed to help users explore routes, access navigation information, and make journeys easier.",
    full_description: "Route NH is an intuitive route discovery and travel intelligence platform engineered to simplify inter-city and highway transit. Incorporating geo-mapping coordinates, landmark identification, and highway amenities indexing, the application gives drivers clarity on upcoming waypoints, tolls, rest areas, and emergency assistance hubs.",
    cover_image_url: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80",
    gallery_images: [
      "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=80"
    ],
    technologies: ["React", "Mapbox GL", "Node.js", "Express", "Tailwind CSS"],
    features: [
      "Interactive highway route plotting with real-time waypoint estimation",
      "Comprehensive rest-stop, fuel, and charging station directory",
      "Offline route map downloads for remote highway corridors",
      "Emergency helpline integration and location beacon transmission"
    ],
    objective: "Empower road travelers with actionable, distilled route guidance that prioritizes safety, convenience, and low-distraction usability.",
    github_url: null,
    demo_url: null,
    dev_status: "In Progress",
    status: "published",
    is_featured: true,
    display_order: 2,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p0000000-0000-0000-0000-000000000003",
    title: "Zoloverse",
    slug: "zoloverse",
    category: "Professional",
    short_description: "A digital services platform offering full-stack web development and UI/UX design services, with project showcases and service registration functionality.",
    full_description: "Zoloverse serves as the digital agency portfolio and client acquisition engine for modern creative digital solutions. Featuring immersive animations, high-converting service intake forms, and case-study breakdowns, Zoloverse acts as a streamlined agency front-desk connecting business owners directly to tailored development packages.",
    cover_image_url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    gallery_images: [
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80"
    ],
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS", "Supabase", "Server Actions"],
    features: [
      "Dynamic service catalog with transparent delivery deliverables",
      "Interactive client onboarding and design specification questionnaires",
      "Real-time booking and project consultation scheduler",
      "Rich interactive case-study presentations with before-after comparisons"
    ],
    objective: "Deliver a high-trust agency platform that turns curious site visitors into qualified development and design consultations.",
    github_url: null,
    demo_url: null,
    dev_status: "Completed",
    status: "published",
    is_featured: true,
    display_order: 3,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p0000000-0000-0000-0000-000000000004",
    title: "Lumina Soaps – E-Commerce Platform",
    slug: "lumina-soaps-ecommerce",
    category: "Professional",
    short_description: "An e-commerce platform for a handmade soap brand, featuring product discovery and a smooth, user-friendly online shopping experience.",
    full_description: "Lumina Soaps is an artisanal e-commerce storefront dedicated to organic, handcrafted skincare products. The solution features sensory product storytelling, ingredient transparency filters, persistent cart state, and a friction-free checkout flow designed to showcase craft batch quality.",
    cover_image_url: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1200&q=80",
    gallery_images: [
      "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1200&q=80"
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "Stripe", "PostgreSQL"],
    features: [
      "Clean aesthetic catalog with skin-type filtering and herbal ingredient matrices",
      "Animated quick-add cart drawer with live subtotal calculation",
      "Customer review submission with verified buyer indicators",
      "Responsive mobile checkout optimized for rapid payment completion"
    ],
    objective: "Build an authentic, high-converting digital storefront that mirrors the serene, organic craftsmanship of artisan soap making.",
    github_url: null,
    demo_url: null,
    dev_status: "Completed",
    status: "published",
    is_featured: true,
    display_order: 4,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "p0000000-0000-0000-0000-000000000005",
    title: "Personal Expense Tracker",
    slug: "personal-expense-tracker",
    category: "Personal",
    short_description: "A personal finance management application that helps users record daily expenses, organize transactions, track spending patterns, and manage budgets.",
    full_description: "Personal Expense Tracker is a responsive web application designed for personal fiscal awareness and budgeting hygiene. Built with interactive charting, categoric breakdown rings, and cashflow reports, it turns granular day-to-day transactions into clear, actionable financial intelligence.",
    cover_image_url: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
    gallery_images: [
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80"
    ],
    technologies: ["React", "TypeScript", "Chart.js", "Tailwind CSS", "Supabase"],
    features: [
      "Instant transaction recording with custom tags and recurring bill flags",
      "Interactive category distribution charts and monthly burn-rate analytics",
      "Custom threshold alerts for discretionary spending ceilings",
      "CSV export and automated monthly financial summaries"
    ],
    objective: "Help users take command of their financial trajectory through disciplined, intuitive transaction tracking.",
    github_url: null,
    demo_url: null,
    dev_status: "Completed",
    status: "published",
    is_featured: true,
    display_order: 5,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const DEFAULT_SKILL_CATEGORIES: SkillCategory[] = [
  { id: "c1", name: "Frontend Development", display_order: 1, created_at: "" },
  { id: "c2", name: "Backend Development", display_order: 2, created_at: "" },
  { id: "c3", name: "Programming Languages", display_order: 3, created_at: "" },
  { id: "c4", name: "Frameworks & Libraries", display_order: 4, created_at: "" },
  { id: "c5", name: "Database Management", display_order: 5, created_at: "" },
  { id: "c6", name: "Development Tools", display_order: 6, created_at: "" },
  { id: "c7", name: "UI/UX Design", display_order: 7, created_at: "" },
];

export const DEFAULT_SKILLS: Skill[] = [
  { id: "s1", category_id: "c1", category_name: "Frontend Development", name: "React.js", icon: "Atom", is_featured: true, display_order: 1, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s2", category_id: "c1", category_name: "Frontend Development", name: "Next.js App Router", icon: "Globe", is_featured: true, display_order: 2, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s3", category_id: "c1", category_name: "Frontend Development", name: "Tailwind CSS", icon: "Palette", is_featured: true, display_order: 3, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s4", category_id: "c1", category_name: "Frontend Development", name: "Framer Motion", icon: "Sparkles", is_featured: true, display_order: 4, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s5", category_id: "c2", category_name: "Backend Development", name: "Node.js", icon: "Server", is_featured: true, display_order: 1, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s6", category_id: "c2", category_name: "Backend Development", name: "Express.js", icon: "Workflow", is_featured: false, display_order: 2, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s7", category_id: "c2", category_name: "Backend Development", name: "RESTful APIs", icon: "Network", is_featured: true, display_order: 3, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s8", category_id: "c3", category_name: "Programming Languages", name: "TypeScript", icon: "FileCode", is_featured: true, display_order: 1, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s9", category_id: "c3", category_name: "Programming Languages", name: "JavaScript (ES6+)", icon: "FileJson", is_featured: true, display_order: 2, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s10", category_id: "c3", category_name: "Programming Languages", name: "SQL", icon: "Database", is_featured: false, display_order: 3, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s11", category_id: "c5", category_name: "Database Management", name: "PostgreSQL", icon: "Database", is_featured: true, display_order: 1, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s12", category_id: "c5", category_name: "Database Management", name: "Supabase & RLS", icon: "Zap", is_featured: true, display_order: 2, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s13", category_id: "c6", category_name: "Development Tools", name: "Git & GitHub", icon: "GitBranch", is_featured: true, display_order: 1, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s14", category_id: "c6", category_name: "Development Tools", name: "Render Cloud", icon: "Cloud", is_featured: true, display_order: 2, is_enabled: true, created_at: "", updated_at: "" },
  { id: "s15", category_id: "c7", category_name: "UI/UX Design", name: "Figma Wireframing", icon: "Figma", is_featured: false, display_order: 1, is_enabled: true, created_at: "", updated_at: "" },
];

export const DEFAULT_EXPERIENCES: Experience[] = [
  {
    id: "e1",
    position: "Software Development Intern",
    organization: "Zovial Imperium Private Limited",
    org_logo_url: null,
    employment_type: "Internship",
    start_date: "July 2026",
    end_date: "August 2026",
    is_current: false,
    description: "Contributed to core frontend and full-stack web modules, collaborating with cross-functional development teams on customer-facing interfaces and backend integrations.",
    responsibilities: [
      "Engineered performant, responsive user interfaces adhering to strict brand design systems",
      "Integrated backend REST endpoints with optimized client-side state handling and caching",
      "Participated in code reviews, bug remediation, and automated cross-browser testing suites",
      "Documented component libraries and API interaction contracts for engineering team members"
    ],
    display_order: 1,
    is_visible: true,
    created_at: "",
    updated_at: "",
  },
  {
    id: "e2",
    position: "President – Department Coding Club",
    organization: "Department of Computer Applications",
    org_logo_url: null,
    employment_type: "Leadership",
    start_date: "August 2025",
    end_date: "Present",
    is_current: true,
    description: "Leading the student developer community, spearheading technical workshops, coding bootcamps, and hackathon teams to foster engineering excellence across the department.",
    responsibilities: [
      "Directing weekly technical workshops on modern web technologies, Git, and data structures",
      "Organized departmental hackathons and peer mentoring initiatives for junior developers",
      "Mentored 60+ students in full-stack project building and competitive programming fundamentals",
      "Coordinated guest seminars with industry engineering leaders and alumni"
    ],
    display_order: 2,
    is_visible: true,
    created_at: "",
    updated_at: "",
  },
];

export const DEFAULT_EDUCATION: Education[] = [
  {
    id: "d1",
    institution: "Prince Shri Venkateshwara Arts and Science College",
    degree: "Bachelor of Computer Applications (BCA)",
    department: "Department of Computer Applications",
    start_year: "2024",
    graduation_year: "2027",
    current_status: "Expected Graduation: 2027",
    description: "Comprehensive undergraduate curriculum covering software engineering, relational databases, data structures, algorithms, object-oriented programming, and web architectures.",
    institution_logo_url: null,
    display_order: 1,
    is_visible: true,
    created_at: "",
    updated_at: "",
  },
];

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  {
    id: "a1",
    title: "1st Dan Black Belt",
    category: "Martial Arts",
    description: 'Awarded the prestigious 1st Dan Black Belt in International Shorin-Ryu Karate after rigorous multi-year training, mastering traditional Katas, Kumite, and the disciplined mental fortitude that drives "Discipline Beyond Code."',
    date: "2024",
    organization: "International Shorin-Ryu Karate Federation",
    certificate_url: null,
    photos: [],
    is_featured: true,
    display_order: 1,
    is_visible: true,
    created_at: "",
    updated_at: "",
  },
  {
    id: "a2",
    title: "Two-time State Championship Winner",
    category: "Martial Arts & Athletics",
    description: "Clinched Gold medal honors across two consecutive State-level Karate Tournaments, demonstrating peak tactical agility, competitive focus, and disciplined execution.",
    date: "2023 – 2024",
    organization: "State Karate Championship Association",
    certificate_url: null,
    photos: [],
    is_featured: true,
    display_order: 2,
    is_visible: true,
    created_at: "",
    updated_at: "",
  },
];

export const DEFAULT_RESUME: Resume = {
  id: "r1",
  title: "R.N. Thirukailash – Professional Resume",
  file_url: "/resume/thirukailash-resume.pdf",
  file_size: "145 KB",
  version: "2026.1",
  is_active: true,
  is_visible: true,
  created_at: "",
  updated_at: "",
};

export const DEFAULT_SOCIAL_LINKS: SocialLink[] = [
  { id: "sl1", platform: "GitHub", url: "https://github.com/thirukailash", icon: "Github", display_order: 1, is_visible: true, created_at: "" },
  { id: "sl2", platform: "LinkedIn", url: "https://linkedin.com/in/thirukailash", icon: "Linkedin", display_order: 2, is_visible: true, created_at: "" },
  { id: "sl3", platform: "Instagram", url: "https://instagram.com/thirukailash", icon: "Instagram", display_order: 3, is_visible: true, created_at: "" },
  { id: "sl4", platform: "Facebook", url: "https://facebook.com/thirukailash", icon: "Facebook", display_order: 4, is_visible: true, created_at: "" },
  { id: "sl5", platform: "Email", url: "mailto:thirukailashdevil@gmail.com", icon: "Mail", display_order: 5, is_visible: true, created_at: "" },
];

export const DEFAULT_SETTINGS: Record<string, any> = {
  branding: {
    site_name: "R.N. Thirukailash",
    logo_text: "RT",
    tagline: "Discipline Beyond Code",
    footer_credit: "Designed & Engineered by R.N. Thirukailash. All rights reserved.",
  },
  theme: {
    default_theme: "dark",
    allow_theme_switch: true,
  },
  hero: {
    eyebrow: "DISCIPLINE BEYOND CODE",
    title: "R.N. Thirukailash",
    highlighted_phrase: "Full-Stack Developer & Martial Artist",
    subtitle: "BCA Student crafting high-performance, resilient web solutions with precision, modern full-stack technologies, and unwavering discipline.",
    cta_projects_label: "View Projects",
    cta_resume_label: "Download Resume",
    cta_contact_label: "Get in Touch",
  },
  sections: {
    hero: { enabled: true, order: 1, title: "Hero" },
    about: { enabled: true, order: 2, title: "About Me", subtitle: "Philosophy, background, and dedication" },
    featured_projects: { enabled: true, order: 3, title: "Featured Projects", subtitle: "Selected software systems and web engineering" },
    skills: { enabled: true, order: 4, title: "Technical Skills", subtitle: "Engineering toolkit and domain proficiency" },
    experience: { enabled: true, order: 5, title: "Professional Experience", subtitle: "Internships, community leadership, and roles" },
    achievements: { enabled: true, order: 6, title: "Achievements", subtitle: "Black belt accolades & competitive triumphs" },
    contact_cta: { enabled: true, order: 7, title: "Let's Build Something Exceptional", subtitle: "Open for full-time opportunities, internships, and freelance projects" },
  },
  seo: {
    meta_title: "R.N. Thirukailash – Developer Portfolio",
    meta_description: "Official developer portfolio of R.N. Thirukailash — Full-Stack Developer, BCA Student, 1st Dan Black Belt. Chennai, India.",
    keywords: "Thirukailash, Full-Stack Developer, React, Next.js, TypeScript, Chennai, BCA, Karate Black Belt",
  },
};

// ==========================================
// DATA RETRIEVAL FUNCTIONS
// ==========================================

export async function getProfile(): Promise<Profile> {
  if (!isSupabaseConfigured()) return DEFAULT_PROFILE;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("getProfile error:", error.message);
      return DEFAULT_PROFILE;
    }
    if (!data) return DEFAULT_PROFILE;
    return data as Profile;
  } catch (err) {
    console.error("getProfile exception:", err);
    return DEFAULT_PROFILE;
  }
}

export async function getProjects(options?: {
  category?: string;
  status?: string;
  limit?: number;
  featuredOnly?: boolean;
  includeAllStatuses?: boolean;
}): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    let list = DEFAULT_PROJECTS;
    if (options?.featuredOnly) list = list.filter((p) => p.is_featured);
    if (options?.category && options.category !== "All") {
      list = list.filter((p) => p.category === options.category);
    }
    if (options?.limit) list = list.slice(0, options.limit);
    return list;
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true });

    if (options?.category && options.category !== "All") {
      query = query.eq("category", options.category);
    }
    if (!options?.includeAllStatuses) {
      query = query.eq("status", options?.status || "published");
    } else if (options?.status) {
      query = query.eq("status", options.status);
    }
    if (options?.featuredOnly) {
      query = query.eq("is_featured", true);
    }
    if (options?.limit) {
      query = query.limit(options.limit);
    }

    const { data, error } = await query;
    if (error) {
      console.error("getProjects error:", error.message);
      return [];
    }
    return (data || []) as Project[];
  } catch (err) {
    console.error("getProjects exception:", err);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_PROJECTS.find((p) => p.slug === slug) || null;
  }
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();

    if (error) {
      console.error("getProjectBySlug error:", error.message);
      return null;
    }
    return (data as Project) || null;
  } catch (err) {
    console.error("getProjectBySlug exception:", err);
    return null;
  }
}

export async function getSkillCategories(): Promise<SkillCategory[]> {
  if (!isSupabaseConfigured()) return DEFAULT_SKILL_CATEGORIES;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("skill_categories")
      .select("*")
      .order("display_order", { ascending: true });

    if (error) {
      console.error("getSkillCategories error:", error.message);
      return [];
    }
    return (data || []) as SkillCategory[];
  } catch (err) {
    console.error("getSkillCategories exception:", err);
    return [];
  }
}

export async function getSkills(
  featuredOnly = false,
  includeDisabled = false
): Promise<Skill[]> {
  if (!isSupabaseConfigured()) {
    return featuredOnly ? DEFAULT_SKILLS.filter((s) => s.is_featured) : DEFAULT_SKILLS;
  }
  try {
    const supabase = await createClient();
    let query = supabase
      .from("skills")
      .select("*, skill_categories(name)")
      .order("display_order", { ascending: true });

    if (!includeDisabled) {
      query = query.eq("is_enabled", true);
    }
    if (featuredOnly) {
      query = query.eq("is_featured", true);
    }

    const { data, error } = await query;
    if (error) {
      console.error("getSkills error:", error.message);
      return [];
    }
    return (data || []).map((item: any) => ({
      ...item,
      category_name: item.skill_categories?.name || "General",
    })) as Skill[];
  } catch (err) {
    console.error("getSkills exception:", err);
    return [];
  }
}

export async function getExperiences(includeHidden = false): Promise<Experience[]> {
  if (!isSupabaseConfigured()) return DEFAULT_EXPERIENCES;
  try {
    const supabase = await createClient();
    let query = supabase
      .from("experiences")
      .select("*")
      .order("display_order", { ascending: true });

    if (!includeHidden) {
      query = query.eq("is_visible", true);
    }

    const { data, error } = await query;
    if (error) {
      console.error("getExperiences error:", error.message);
      return [];
    }
    return (data || []) as Experience[];
  } catch (err) {
    console.error("getExperiences exception:", err);
    return [];
  }
}

export async function getEducation(includeHidden = false): Promise<Education[]> {
  if (!isSupabaseConfigured()) return DEFAULT_EDUCATION;
  try {
    const supabase = await createClient();
    let query = supabase
      .from("education")
      .select("*")
      .order("display_order", { ascending: true });

    if (!includeHidden) {
      query = query.eq("is_visible", true);
    }

    const { data, error } = await query;
    if (error) {
      console.error("getEducation error:", error.message);
      return [];
    }
    return (data || []) as Education[];
  } catch (err) {
    console.error("getEducation exception:", err);
    return [];
  }
}

export async function getAchievements(
  featuredOnly = false,
  includeHidden = false
): Promise<Achievement[]> {
  if (!isSupabaseConfigured()) {
    return featuredOnly
      ? DEFAULT_ACHIEVEMENTS.filter((a) => a.is_featured)
      : DEFAULT_ACHIEVEMENTS;
  }
  try {
    const supabase = await createClient();
    let query = supabase
      .from("achievements")
      .select("*")
      .order("display_order", { ascending: true });

    if (!includeHidden) {
      query = query.eq("is_visible", true);
    }
    if (featuredOnly) {
      query = query.eq("is_featured", true);
    }

    const { data, error } = await query;
    if (error) {
      console.error("getAchievements error:", error.message);
      return [];
    }
    return (data || []) as Achievement[];
  } catch (err) {
    console.error("getAchievements exception:", err);
    return [];
  }
}

export async function getActiveResume(): Promise<Resume> {
  if (!isSupabaseConfigured()) return DEFAULT_RESUME;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .eq("is_active", true)
      .eq("is_visible", true)
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("getActiveResume error:", error.message);
      return DEFAULT_RESUME;
    }
    if (!data) return DEFAULT_RESUME;
    return data as Resume;
  } catch (err) {
    console.error("getActiveResume exception:", err);
    return DEFAULT_RESUME;
  }
}

export async function getResumes(): Promise<Resume[]> {
  if (!isSupabaseConfigured()) return [DEFAULT_RESUME];
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("resumes")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getResumes error:", error.message);
      return [];
    }
    return (data || []) as Resume[];
  } catch (err) {
    console.error("getResumes exception:", err);
    return [];
  }
}

export async function getSocialLinks(includeHidden = false): Promise<SocialLink[]> {
  if (!isSupabaseConfigured()) return DEFAULT_SOCIAL_LINKS;
  try {
    const supabase = await createClient();
    let query = supabase
      .from("social_links")
      .select("*")
      .order("display_order", { ascending: true });

    if (!includeHidden) {
      query = query.eq("is_visible", true);
    }

    const { data, error } = await query;
    if (error) {
      console.error("getSocialLinks error:", error.message);
      return [];
    }
    return (data || []) as SocialLink[];
  } catch (err) {
    console.error("getSocialLinks exception:", err);
    return [];
  }
}

export async function getSiteSettings(key?: string): Promise<Record<string, any>> {
  if (!isSupabaseConfigured()) {
    return key ? DEFAULT_SETTINGS[key] || {} : DEFAULT_SETTINGS;
  }
  try {
    const supabase = await createClient();
    if (key) {
      const { data, error } = await supabase
        .from("site_settings")
        .select("value")
        .eq("key", key)
        .maybeSingle();

      if (error) {
        console.error("getSiteSettings error:", error.message);
        return DEFAULT_SETTINGS[key] || {};
      }
      if (!data) return DEFAULT_SETTINGS[key] || {};
      return data.value;
    }

    const { data, error } = await supabase.from("site_settings").select("key, value");
    if (error || !data || data.length === 0) return DEFAULT_SETTINGS;

    const settingsMap: Record<string, any> = { ...DEFAULT_SETTINGS };
    data.forEach((item: any) => {
      settingsMap[item.key] = item.value;
    });
    return settingsMap;
  } catch (err) {
    console.error("getSiteSettings exception:", err);
    return key ? DEFAULT_SETTINGS[key] || {} : DEFAULT_SETTINGS;
  }
}

function computeProfileCompletion(
  profile: Profile | null,
  counts: {
    skills: number;
    projects: number;
    education: number;
    resumes: number;
  }
): number {
  const checks = [
    Boolean(profile?.full_name?.trim()),
    Boolean(profile?.title?.trim()),
    Boolean(profile?.bio?.trim()),
    Boolean(profile?.short_intro?.trim()),
    Boolean(profile?.location?.trim()),
    Boolean(profile?.email?.trim()),
    Boolean(profile?.brand_statement?.trim()),
    Boolean(profile?.avatar_url),
    counts.education > 0,
    counts.skills > 0,
    counts.projects > 0,
    counts.resumes > 0,
  ];
  const completed = checks.filter(Boolean).length;
  return Math.round((completed / checks.length) * 100);
}

export async function getDashboardStats(): Promise<DashboardStats> {
  if (!isSupabaseConfigured()) {
    return {
      totalProjects: DEFAULT_PROJECTS.length,
      publishedProjects: DEFAULT_PROJECTS.length,
      draftProjects: 0,
      totalSkills: DEFAULT_SKILLS.length,
      skillCategories: DEFAULT_SKILL_CATEGORIES.length,
      experienceEntries: DEFAULT_EXPERIENCES.length,
      achievements: DEFAULT_ACHIEVEMENTS.length,
      totalMessages: 0,
      unreadMessages: 0,
      profileCompletion: computeProfileCompletion(DEFAULT_PROFILE, {
        skills: DEFAULT_SKILLS.length,
        projects: DEFAULT_PROJECTS.length,
        education: DEFAULT_EDUCATION.length,
        resumes: 1,
      }),
    };
  }
  try {
    const supabase = await createClient();

    const [
      { count: totalProjects },
      { count: publishedProjects },
      { count: draftProjects },
      { count: totalSkills },
      { count: skillCategories },
      { count: experienceEntries },
      { count: achievements },
      { count: totalMessages },
      { count: unreadMessages },
      { count: educationCount },
      { count: resumesCount },
      { data: profileData },
    ] = await Promise.all([
      supabase.from("projects").select("*", { count: "exact", head: true }),
      supabase.from("projects").select("*", { count: "exact", head: true }).eq("status", "published"),
      supabase.from("projects").select("*", { count: "exact", head: true }).eq("status", "draft"),
      supabase.from("skills").select("*", { count: "exact", head: true }),
      supabase.from("skill_categories").select("*", { count: "exact", head: true }),
      supabase.from("experiences").select("*", { count: "exact", head: true }),
      supabase.from("achievements").select("*", { count: "exact", head: true }),
      supabase.from("contact_messages").select("*", { count: "exact", head: true }),
      supabase.from("contact_messages").select("*", { count: "exact", head: true }).eq("status", "unread"),
      supabase.from("education").select("*", { count: "exact", head: true }),
      supabase.from("resumes").select("*", { count: "exact", head: true }),
      supabase.from("profiles").select("*").limit(1).maybeSingle(),
    ]);

    return {
      totalProjects: totalProjects ?? 0,
      publishedProjects: publishedProjects ?? 0,
      draftProjects: draftProjects ?? 0,
      totalSkills: totalSkills ?? 0,
      skillCategories: skillCategories ?? 0,
      experienceEntries: experienceEntries ?? 0,
      achievements: achievements ?? 0,
      totalMessages: totalMessages ?? 0,
      unreadMessages: unreadMessages ?? 0,
      profileCompletion: computeProfileCompletion(
        (profileData as Profile | null) || null,
        {
          skills: totalSkills ?? 0,
          projects: totalProjects ?? 0,
          education: educationCount ?? 0,
          resumes: resumesCount ?? 0,
        }
      ),
    };
  } catch (err) {
    console.error("getDashboardStats exception:", err);
    return {
      totalProjects: 0,
      publishedProjects: 0,
      draftProjects: 0,
      totalSkills: 0,
      skillCategories: 0,
      experienceEntries: 0,
      achievements: 0,
      totalMessages: 0,
      unreadMessages: 0,
      profileCompletion: 0,
    };
  }
}

