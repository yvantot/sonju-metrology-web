# SONJU Metrology Solutions Inc. — Improved Web Platform

An improved, modular **HTML, CSS, JavaScript (ES Modules), and Supabase (PostgreSQL)** web platform for **SONJU Metrology Solutions Inc.** (`sonju.ph`).

## Key Improvements Over the Original Site

- **Brand-aligned tri-tone color system:** Deep forest dark green (`#061D12` / `#0B301E`), vibrant emerald green (`#22C55E` / `#4ADE80`), and cool metallic grey (`#1B221F` through `#F1F4F2`) echoing SONJU's actual laboratory identity and team uniforms.
- **Accessible, searchable HTML instead of cropped slide images:** Services, Service Advantages, Milestones (fixed into chronological `2009–2026` order), Team & Admin Directory, Accreditations (`LA-2010-304B`, DOST OneLab `2023-ML-02`), and all 6 Calibration Capability disciplines are clean, responsive, searchable HTML.
- **Interactive Calibration Capabilities Explorer:** Live keyword search, discipline tabs, "New Capabilities Only" filter (including RF up to 75 GHz, UTM up to 200 kN, ISO 6789-2:2017 torque), and one-click **+ Add to RFQ** attachment.
- **Dedicated Compliance Section:** Replaces the external reel link with structured ISO/IEC 17025:2017, ISO 6789, DOST OneLab, EHS, PhilGEPS Platinum, and impartiality governance cards.
- **Simple FAQ Bot (`SONJU MetroBot`):** Replaces the incorrect civil-engineering boilerplate FAQ with authentic metrology FAQs and an interactive English + Taglish keyword-scoring assistant.
- **Supabase (PostgreSQL) Backend + Staff Admin Portal (`admin.html`):** Full PostgreSQL schema with Row Level Security (`supabase/schema.sql`), idempotent seed script (`supabase/seed.sql`), and a working Admin Portal for managing RFQs, FAQ Bot entries, calibration capabilities, and subscribers — with seamless **Local Demo Mode** fallback when Supabase credentials are not yet configured.

## Project Structure

```text
sonju-metrology-web/
├── index.html                      # Public site (all 14 sections + floating FAQ bot)
├── admin.html                      # Staff Admin Portal (Supabase PostgreSQL / Demo CRUD)
├── assets/
│   └── images/                     # Optimized SONJU logo, team photos, portraits, certs, lab & wellness photos
├── css/
│   ├── tokens.css                  # Color palette, typography, spacing, radii, shadows
│   ├── base.css                    # Reset, accessibility, buttons, badges, forms
│   ├── layout.css                  # Header, dropdown menus, mobile drawer, footer
│   ├── sections.css                # Section layouts (Hero through Location/RFQ)
│   ├── faq-bot.css                 # Floating FAQ Bot widget styles
│   └── admin.css                   # Admin dashboard styles
├── js/
│   ├── config.example.js           # Supabase credentials template
│   ├── config.js                   # Active runtime config (empty -> Local Demo Mode)
│   ├── main.js                     # Public page bootstrapper
│   ├── adminMain.js                # Admin portal controller
│   ├── data/
│   │   ├── seedData.js             # Authentic SONJU data mirroring supabase/seed.sql
│   │   └── repository.js           # Unified Supabase/Demo data & UI preference repository
│   ├── services/
│   │   └── supabaseClient.js       # Zero-dependency Supabase PostgREST + Auth client
│   ├── modules/
│   │   ├── faqBotEngine.js         # Pure English + Taglish FAQ matching engine
│   │   ├── faqBotUI.js             # Floating FAQ bot widget DOM controller
│   │   ├── capabilitiesFilter.js   # Pure search & discipline filtering
│   │   ├── businessHours.js        # Asia/Manila open/closed calculator
│   │   ├── navigation.js           # Accessible dropdowns & mobile drawer
│   │   ├── sectionsRenderer.js     # Dynamic section renderers
│   │   └── formsController.js      # RFQ & Newsletter form controllers
│   └── utils/
│       ├── dom.js                  # XSS-safe HTML escaping & formatting helpers
│       └── validators.js           # Boundary input validation & sanitization
├── supabase/
│   ├── schema.sql                  # PostgreSQL tables, indexes, triggers, and RLS policies
│   └── seed.sql                    # Idempotent seed data for all SONJU catalog & FAQ rows
└── tests/                          # Automated Node test suite (`npm test`)
```

## Quick Start (Local Demo Mode)

No build step or external dependencies are required. Serve the project folder over any local static HTTP server (required for ES modules):

```bash
python -m http.server 4173
```

Open:
- Public site: `http://localhost:4173/index.html`
- Admin portal: `http://localhost:4173/admin.html`

In Local Demo Mode, submitted RFQs, newsletter signups, and Admin Portal edits persist in `localStorage`.

## Connecting Supabase (PostgreSQL)

1. Create a new project in [Supabase](https://supabase.com/).
2. Open **SQL Editor** and run [`supabase/schema.sql`](supabase/schema.sql).
3. Run [`supabase/seed.sql`](supabase/seed.sql) to populate services, calibration capabilities, milestones, team members, and FAQs.
4. Create a staff user under **Authentication -> Users** for logging into `admin.html`.
5. Copy your **Project URL** and **anon public key** from **Project Settings -> API** into `js/config.js`:

```js
export const SUPABASE_CONFIG = Object.freeze({
  url: 'https://YOUR-PROJECT-REF.supabase.co',
  anonKey: 'YOUR-SUPABASE-ANON-KEY',
});
```

> **Security Note:** Never place your Supabase `service_role` key in browser code. Public and admin permissions are enforced in PostgreSQL by the Row Level Security (RLS) policies defined in `supabase/schema.sql`.

## Running Automated Tests

Requires Node.js 20+:

```bash
npm test
```
