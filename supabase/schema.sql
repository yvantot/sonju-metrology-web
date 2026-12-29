-- ============================================================================
-- SONJU Metrology Solutions Inc. — Supabase (PostgreSQL) Database Schema
-- ============================================================================
-- Run this file inside the Supabase SQL Editor (Database -> SQL Editor).
-- Next, run supabase/seed.sql to populate all initial catalog and FAQ rows.
--
-- Security model (Row Level Security):
--   * Public visitors (role: anon) can READ public catalog/FAQ tables.
--   * Public visitors (role: anon) can INSERT inquiries and newsletter signups,
--     but cannot view, update, or delete other visitors' private submissions.
--   * Authenticated staff (role: authenticated) can manage all tables via
--     admin.html. If you later invite non-admin users to Supabase Auth, add an
--     admin_users(user_id uuid primary key) table and check auth.uid() against it.
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Shared trigger: keep updated_at accurate on every UPDATE
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. Core Services (Calibration, Sales/Outsource, Repair, Training)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE CHECK (char_length(trim(code)) > 0),
  title text NOT NULL CHECK (char_length(trim(title)) > 0),
  summary text NOT NULL CHECK (char_length(trim(summary)) > 0),
  highlights text[] NOT NULL DEFAULT '{}',
  image_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS trg_services_updated_at ON public.services;
CREATE TRIGGER trg_services_updated_at
  BEFORE UPDATE ON public.services
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 2. Calibration Capabilities (Searchable Instrument Scope)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.calibration_capabilities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  discipline text NOT NULL CHECK (
    discipline IN (
      'dimensional',
      'electrical',
      'industrial',
      'temperature',
      'radio-frequency',
      'other'
    )
  ),
  discipline_label text NOT NULL CHECK (char_length(trim(discipline_label)) > 0),
  instrument_name text NOT NULL CHECK (char_length(trim(instrument_name)) > 0),
  is_new boolean NOT NULL DEFAULT false,
  notes text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (discipline, instrument_name)
);

CREATE INDEX IF NOT EXISTS idx_capabilities_discipline
  ON public.calibration_capabilities (discipline, sort_order);

-- ----------------------------------------------------------------------------
-- 3. Company Milestones (Chronological Timeline 2009–2026+)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.milestones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  year integer NOT NULL UNIQUE CHECK (year >= 2000 AND year <= 2100),
  era text NOT NULL CHECK (era IN ('2009-2014', '2016-2022', '2023-2026')),
  title text NOT NULL CHECK (char_length(trim(title)) > 0),
  highlights text[] NOT NULL DEFAULT '{}',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

CREATE INDEX IF NOT EXISTS idx_milestones_year
  ON public.milestones (year ASC);

-- ----------------------------------------------------------------------------
-- 4. Team & Admin Directory
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (char_length(trim(full_name)) > 0),
  role text NOT NULL CHECK (char_length(trim(role)) > 0),
  department text NOT NULL CHECK (
    department IN (
      'executive',
      'admin-leadership',
      'admin-assistants',
      'service-counselors'
    )
  ),
  bio text NOT NULL DEFAULT '',
  photo_url text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  UNIQUE (full_name, role)
);

CREATE INDEX IF NOT EXISTS idx_team_department
  ON public.team_members (department, sort_order);

-- ----------------------------------------------------------------------------
-- 5. FAQ Knowledge Base (Powers both On-Page FAQs & Simple FAQ Bot)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category text NOT NULL CHECK (char_length(trim(category)) > 0),
  question text NOT NULL UNIQUE CHECK (char_length(trim(question)) > 0),
  answer text NOT NULL CHECK (char_length(trim(answer)) > 0),
  keywords text[] NOT NULL DEFAULT '{}',
  is_featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS trg_faqs_updated_at ON public.faqs;
CREATE TRIGGER trg_faqs_updated_at
  BEFORE UPDATE ON public.faqs
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_faqs_featured
  ON public.faqs (is_featured DESC, sort_order ASC);

-- ----------------------------------------------------------------------------
-- 6. Customer Inquiries & Requests for Quotation (RFQ)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE CHECK (char_length(trim(reference_code)) >= 6),
  full_name text NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  company text NOT NULL DEFAULT '',
  email text NOT NULL CHECK (position('@' IN email) > 1),
  phone text NOT NULL DEFAULT '',
  service_type text NOT NULL CHECK (
    service_type IN (
      'Calibration',
      'Sales / Outsource',
      'Repair',
      'Training',
      'Onsite Calibration',
      'General Inquiry'
    )
  ),
  instruments text[] NOT NULL DEFAULT '{}',
  message text NOT NULL CHECK (char_length(trim(message)) >= 5),
  status text NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'in_review', 'quoted', 'closed')
  ),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

DROP TRIGGER IF EXISTS trg_inquiries_updated_at ON public.inquiries;
CREATE TRIGGER trg_inquiries_updated_at
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE INDEX IF NOT EXISTS idx_inquiries_status_created
  ON public.inquiries (status, created_at DESC);

-- ----------------------------------------------------------------------------
-- 7. Newsletter Subscribers
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (position('@' IN email) > 1),
  created_at timestamptz NOT NULL DEFAULT timezone('utc', now())
);

-- ============================================================================
-- Row Level Security (RLS) Policies
-- ============================================================================
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.calibration_capabilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subscribers ENABLE ROW LEVEL SECURITY;

-- Public catalog tables: anyone can read; authenticated staff can write
DROP POLICY IF EXISTS "Public read services" ON public.services;
CREATE POLICY "Public read services"
  ON public.services FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin manage services" ON public.services;
CREATE POLICY "Admin manage services"
  ON public.services FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read capabilities" ON public.calibration_capabilities;
CREATE POLICY "Public read capabilities"
  ON public.calibration_capabilities FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin manage capabilities" ON public.calibration_capabilities;
CREATE POLICY "Admin manage capabilities"
  ON public.calibration_capabilities FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read milestones" ON public.milestones;
CREATE POLICY "Public read milestones"
  ON public.milestones FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin manage milestones" ON public.milestones;
CREATE POLICY "Admin manage milestones"
  ON public.milestones FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read team" ON public.team_members;
CREATE POLICY "Public read team"
  ON public.team_members FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin manage team" ON public.team_members;
CREATE POLICY "Admin manage team"
  ON public.team_members FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public read faqs" ON public.faqs;
CREATE POLICY "Public read faqs"
  ON public.faqs FOR SELECT USING (true);

DROP POLICY IF EXISTS "Admin manage faqs" ON public.faqs;
CREATE POLICY "Admin manage faqs"
  ON public.faqs FOR ALL TO authenticated USING (true) WITH CHECK (true);

-- Customer submissions: public can INSERT only; authenticated staff can manage
DROP POLICY IF EXISTS "Public submit inquiry" ON public.inquiries;
CREATE POLICY "Public submit inquiry"
  ON public.inquiries FOR INSERT TO anon, authenticated
  WITH CHECK (status = 'new');

DROP POLICY IF EXISTS "Admin manage inquiries" ON public.inquiries;
CREATE POLICY "Admin manage inquiries"
  ON public.inquiries FOR ALL TO authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Public subscribe newsletter" ON public.subscribers;
CREATE POLICY "Public subscribe newsletter"
  ON public.subscribers FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(trim(email)) >= 5);

DROP POLICY IF EXISTS "Admin manage subscribers" ON public.subscribers;
CREATE POLICY "Admin manage subscribers"
  ON public.subscribers FOR ALL TO authenticated USING (true) WITH CHECK (true);
