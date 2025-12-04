# Project Plan: JOeve Smart Solutions Lead Capture & Diagnostic App

I will build the application using **Next.js 14 (App Router)**, **Tailwind CSS**, **Shadcn/UI**, and **Supabase**.

## 1. Project Setup & Configuration
- Initialize Next.js 14 project with TypeScript, Tailwind CSS, and ESLint.
- Install core dependencies: `lucide-react`, `zod`, `react-hook-form`, `@supabase/supabase-js`, `jspdf`.
- Initialize Shadcn/UI and install necessary components (Button, Card, Form, Input, Textarea, Checkbox, Select, Table, Dialog, Badge, etc.).
- Setup environment variables structure (`.env.local`).

## 2. Database & Backend (Supabase)
- Create a `supabase/schema.sql` file containing:
    - Table definitions for `admin_users`, `leads`, and `diagnostics`.
    - RLS (Row Level Security) policies for secure access.
    - Storage bucket configuration for `business_cards`.
- Create Supabase client helper functions (`utils/supabase/client.ts`, `server.ts`).

## 3. Public Frontend (Landing & Form)
- **Landing Page (`app/page.tsx`)**: Implement Hero, Services, Who This Is For, and Benefits sections.
- **Lead Capture Form**: Build a multi-section form with `react-hook-form` and `zod` validation.
    - Handle file upload to Supabase Storage.
    - Implement server actions for form submission and diagnostic generation.

## 4. Diagnostic Logic & Page
- **Logic Engine (`lib/diagnostic.ts`)**: Implement the rule-based scoring system (SEO, Branding, etc.) based on user inputs.
- **Public Diagnostic Page (`app/diagnostic/[token]/page.tsx`)**:
    - Fetch lead and diagnostic data via the secure token.
    - Display scores and detailed notes.
    - Implement **PDF Generation** using `jspdf` for the downloadable report.

## 5. Admin Dashboard
- **Authentication**: Build `/admin/login` using Supabase Auth.
- **Lead Management (`app/admin/leads/page.tsx`)**:
    - Data table with sorting and filtering (Shadcn Table).
    - Detail view dialog for inspecting individual leads and diagnostics.
- **Export**: Implement CSV export functionality.

## 6. Refinement & Verification
- Verify responsive design and UX.
- Test the full flow: Landing -> Form -> Diagnostic -> PDF.
- Test Admin flow: Login -> View Leads -> Export.
