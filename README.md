# JOeve Smart Solutions - Lead Capture & Diagnostic App

This is a Next.js 14 application built with Tailwind CSS, Shadcn/UI, and Supabase.

## Features

- **Landing Page**: Explains services and value proposition.
- **Lead Capture Form**: Comprehensive form for potential clients to self-assess.
- **Diagnostic System**: Automated rule-based diagnostic engine.
- **Public Diagnostic Page**: Viewable via secure token, with PDF download.
- **Admin Dashboard**: Secure area to manage leads, view insights, and export reports.

## Setup Instructions

### 1. Prerequisites

- Node.js 18+
- A Supabase account

### 2. Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials:

```bash
cp .env.local.example .env.local
```

You need:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (Found in Project Settings -> API -> Service Role)

### 3. Supabase Setup

1. Go to your Supabase project's SQL Editor.
2. Copy the contents of `supabase/schema.sql` and run it.
   - This creates the tables: `admin_users`, `leads`, `diagnostics`.
   - This sets up Row Level Security (RLS) policies.
   - This creates the helper function `get_lead_by_token`.
3. **Storage Setup**:
   - Create a new bucket named `business_cards`.
   - Make it **Public** (so the app can read the uploaded cards).
   - Add a policy to allow authenticated (and public if needed) uploads.
     - *Note: The provided schema includes commented-out instructions for this.*

### 4. Installation

```bash
npm install
```

### 5. Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

### 6. Admin Access

1. Sign up a user in your Supabase Authentication tab manually (or use the client SDK to sign up once).
2. Insert a row into the `admin_users` table linking to that user's `id` (UUID).
   - Example SQL: `insert into public.admin_users (id, email) values ('USER_UUID_HERE', 'admin@joeve.com');`
3. Go to `/admin/login` and log in.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/UI
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Auth
- **PDF Generation**: jspdf & jspdf-autotable
- **Validation**: Zod & React Hook Form
