# R.N. Thirukailash – Premium Personal Developer Portfolio with Separate Admin Domain

> **"Discipline Beyond Code"** — High-performance personal portfolio and dedicated Content Management System engineered with Next.js App Router, Supabase PostgreSQL, and automated Render deployment.

---

## 1. Architectural Blueprint

This repository contains a unified production Next.js application powering two isolated web experiences through hostname-aware routing:

```
                              [ Render Web Service ]
                                        │
           ┌────────────────────────────┴────────────────────────────┐
           ▼                                                         ▼
[ Public Domain: yourdomain.com ]                 [ Admin Domain: admin.yourdomain.com ]
  - RT Monogram Identity                            - Dedicated SaaS CMS Layout
  - Hero with Availability Telemetry                - Database-Driven Dashboard Stats
  - Dynamic Projects & Case Studies                 - Full CRUD Project Manager
  - Category-Filtered Skills Matrix                 - Technical Skills Manager
  - Career Experience & Leadership                  - Career & Leadership Timeline Manager
  - Karate Dan Belt & Achievements Preview          - Academic Education Manager
  - Real-time Active Resume PDF Download            - Achievements & Certificate Manager
  - Protected Contact Inquiries Form                - PDF Resume Versioning & Storage
                                                    - Contact Message Inbox & Statuses
                                                    - Central Site Settings & Branding
                                                    - Immutable Activity Audit Logs
                                        │
                                        ▼
                        [ Supabase Cloud Infrastructure ]
               PostgreSQL • Row Level Security (RLS) • Storage
```

---

## 2. Technology Stack

- **Framework**: Next.js 15 (App Router, Server Components, Server Actions)
- **Language**: TypeScript (Strict typing)
- **Styling**: Tailwind CSS & CSS Variables (Dark theme by default, optional light mode)
- **Database**: Supabase PostgreSQL with strict Row Level Security (RLS)
- **Authentication**: Supabase Auth with cookie-based SSR sessions & PKCE
- **Storage**: Supabase Storage (`portfolio-public` and `portfolio-private` buckets)
- **Icons & Motion**: Lucide React, Framer Motion
- **Hosting**: Render Node.js Web Service (Zero static compromises)

---

## 3. Two-Domain Hostname Routing

The application utilizes Next.js middleware (`middleware.ts`) to resolve incoming hostnames against configured domains:

| Domain | Experience | Routing Behavior |
| :--- | :--- | :--- |
| `yourdomain.com` | **Public Portfolio** | Displays public pages (`/`, `/about`, `/projects`, `/skills`, `/experience`, `/achievements`, `/resume`, `/contact`). Access to `/admin`, `/login`, or `/dashboard` redirects visitors to `https://admin.yourdomain.com/login`. |
| `admin.yourdomain.com` | **Private Admin CMS** | Rewrites clean paths (`/login`, `/dashboard`, `/projects`, etc.) to internal admin route handlers. Unauthenticated requests are restricted and redirected to `/login`. Admin session cookies are kept strictly host-only. |

### Localhost Development Testing
In local development, modern browsers automatically resolve `localhost` subdomains:
- **Public Portfolio**: Open `http://localhost:3000`
- **Admin CMS**: Open `http://admin.localhost:3000` (or append `?app=admin` to switch domain context)

---

## 4. Supabase Database & Security Setup

### Step 1: Execute SQL Migrations
1. In your [Supabase Dashboard](https://supabase.com/dashboard), navigate to **SQL Editor**.
2. Run the migration script located in:
   ```
   supabase/migrations/20261108000000_init_schema.sql
   ```
   This creates:
   - `admin_users` table with `is_admin()` Security Definer authorization function.
   - Core tables: `profiles`, `skill_categories`, `skills`, `projects`, `project_images`, `experiences`, `education`, `achievements`, `resumes`, `contact_messages`, `social_links`, `site_settings`, `admin_activity_logs`.
   - Strict Row Level Security (RLS) policies on every table.
   - Storage buckets: `portfolio-public` and `portfolio-private`.

### Step 2: Seed Initial Records
In the Supabase SQL Editor, run:
```
supabase/seed.sql
```
This populates:
- Profile for **R.N. Thirukailash** ("Discipline Beyond Code").
- 5 initial projects (**KOMS**, **Route NH**, **Zoloverse**, **Lumina Soaps**, and **Personal Expense Tracker**).
- 7 skill categories and 15 initial competencies.
- Software Development Internship (**Zovial Imperium**) & Coding Club President experience.
- BCA undergraduate education (**Prince Shri Venkateshwara Arts and Science College**).
- **1st Dan Black Belt** in Shorin-Ryu Karate & State Championship achievements.

### Step 3: Provision the Initial Administrator
1. Go to **Supabase Dashboard → Authentication → Users** and click **Add User**.
2. Enter email: `thirukailashdevil@gmail.com` and set a secure password.
3. Once the user is created, copy their `User UID`.
4. In the **SQL Editor**, register this UID into the `admin_users` table:
   ```sql
   INSERT INTO public.admin_users (id, email, role)
   VALUES ('<YOUR_USER_UID>', 'thirukailashdevil@gmail.com', 'admin');
   ```

---

## 5. Environment Variables Configuration

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Populate the variables:
```ini
PORTFOLIO_DOMAIN=yourdomain.com
ADMIN_DOMAIN=admin.yourdomain.com
NEXT_PUBLIC_PORTFOLIO_URL=https://yourdomain.com
NEXT_PUBLIC_ADMIN_URL=https://admin.yourdomain.com

NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
SUPABASE_SECRET_KEY=your-server-only-secret-key
```

---

## 6. Local Development

Install dependencies and launch the development server:

```bash
npm install
npm run dev
```

- Public Portfolio: [http://localhost:3000](http://localhost:3000)
- Admin CMS Dashboard: [http://admin.localhost:3000/login](http://admin.localhost:3000/login)

---

## 7. Render Deployment Guide

### Web Service Specification
- **Service Type**: Web Service (Node.js)
- **Build Command**: `npm ci && npm run build`
- **Start Command**: `npm run start`
- **Health Check Path**: `/api/health`

### Render Custom Domain Setup
In your Render Dashboard under **Settings → Custom Domains**, add both domains to the single Web Service:
1. `yourdomain.com`
2. `admin.yourdomain.com`

### DNS Records Configuration
Configure the DNS records at your domain registrar using the target hostname provided by Render:
- **Root Domain (`@`)**: `A` record pointing to Render's IP or `CNAME` / `ALIAS`.
- **Admin Subdomain (`admin`)**: `CNAME` record pointing to your Render service address (e.g., `thirukailash-portfolio.onrender.com`).

---

## 8. License

Designed and engineered for **R.N. Thirukailash**. All rights reserved.

