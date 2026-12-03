export interface Profile {
  id: string;
  full_name: string;
  title: string;
  bio: string;
  short_intro: string;
  location: string;
  email: string;
  phone?: string | null;
  brand_statement: string;
  avatar_url: string | null;
  about_avatar_url?: string | null;
  hero_badge: string;
  availability_status: 'available' | 'busy' | 'open';
  created_at: string;
  updated_at: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  display_order: number;
  created_at: string;
}

export interface Skill {
  id: string;
  category_id: string;
  category_name?: string;
  name: string;
  icon: string | null;
  proficiency?: number | null;
  is_featured: boolean;
  display_order: number;
  is_enabled: boolean;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: 'Professional' | 'Personal';
  short_description: string;
  full_description: string;
  cover_image_url: string | null;
  gallery_images: string[];
  technologies: string[];
  features: string[];
  objective: string | null;
  github_url: string | null;
  demo_url: string | null;
  dev_status: 'Completed' | 'In Progress' | 'Beta';
  status: 'draft' | 'published' | 'archived';
  is_featured: boolean;
  display_order: number;
  created_at: string;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  caption: string | null;
  display_order: number;
  created_at: string;
}

export interface Experience {
  id: string;
  position: string;
  organization: string;
  org_logo_url: string | null;
  employment_type: 'Internship' | 'Leadership' | 'Full-time' | 'Contract';
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
  responsibilities: string[];
  display_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  department: string | null;
  start_year: string;
  graduation_year: string;
  current_status: string;
  description: string | null;
  institution_logo_url: string | null;
  display_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: string;
  description: string;
  date: string;
  organization: string;
  certificate_url: string | null;
  photos: string[];
  is_featured: boolean;
  display_order: number;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface Resume {
  id: string;
  title: string;
  file_url: string;
  file_size: string | null;
  version: string;
  is_active: boolean;
  is_visible: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactMessage {
  id: string;
  full_name: string;
  email: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'replied' | 'archived';
  ip_address: string | null;
  user_agent: string | null;
  created_at: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  icon: string;
  display_order: number;
  is_visible: boolean;
  created_at: string;
}

export interface SiteSettings {
  id: string;
  key: string;
  value: Record<string, any>;
  updated_at: string;
}

export interface AdminActivityLog {
  id: string;
  admin_id: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  details: Record<string, any>;
  created_at: string;
}

export interface DashboardStats {
  totalProjects: number;
  publishedProjects: number;
  draftProjects: number;
  totalSkills: number;
  skillCategories: number;
  experienceEntries: number;
  achievements: number;
  totalMessages: number;
  unreadMessages: number;
  profileCompletion: number;
}

