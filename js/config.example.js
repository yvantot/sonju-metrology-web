/**
 * Supabase Configuration Template
 *
 * Copy your Project URL and Publishable/Anon Key from:
 *   Supabase Dashboard -> Project Settings -> API
 *
 * Then place them in js/config.js (or set window.SONJU_CONFIG before main.js loads).
 * Leave empty strings to run cleanly in Local Demo Mode (persisted in localStorage).
 *
 * SECURITY NOTE: Never put your Supabase `service_role` secret key in frontend code!
 * Only the public `anon` key belongs in browser JavaScript; Row Level Security (RLS)
 * in supabase/schema.sql enforces table permissions on PostgreSQL.
 */
export const SUPABASE_CONFIG = {
  url: 'https://YOUR-PROJECT-REF.supabase.co',
  anonKey: 'YOUR-SUPABASE-ANON-KEY',
};
