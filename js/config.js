/**
 * Runtime Configuration
 *
 * 1. To connect to your live Supabase (PostgreSQL) project:
 *    Replace `url` and `anonKey` below with values from Supabase -> Settings -> API,
 *    or inject `window.SONJU_CONFIG = { url: '...', anonKey: '...' }` from your host.
 * 2. When left blank, the application runs in Local Demo Mode with full UI and
 *    Admin Portal CRUD persisted in localStorage so you can evaluate immediately.
 */
const runtimeOverride =
  typeof globalThis !== 'undefined' && globalThis.SONJU_CONFIG
    ? globalThis.SONJU_CONFIG
    : {};

export const SUPABASE_CONFIG = Object.freeze({
  url: (runtimeOverride.url || '').trim(),
  anonKey: (runtimeOverride.anonKey || '').trim(),
});

/**
 * Returns true only when valid Supabase credentials are provided.
 * Rejects empty strings and template placeholders.
 */
export function isSupabaseConfigured(config = SUPABASE_CONFIG) {
  const url = String(config?.url || '').trim();
  const anonKey = String(config?.anonKey || '').trim();
  if (!url || !anonKey) return false;
  if (url.includes('YOUR-PROJECT-REF') || anonKey.includes('YOUR-SUPABASE-ANON-KEY')) {
    return false;
  }
  return /^https?:\/\/.+/i.test(url);
}
