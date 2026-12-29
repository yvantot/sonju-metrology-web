import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { isSupabaseConfigured } from '../js/config.js';
import { SUPABASE_CONFIG as EXAMPLE_CONFIG } from '../js/config.example.js';
import { SEED_SERVICES, SEED_TEAM } from '../js/data/seedData.js';

const ROOT = path.resolve(import.meta.dirname, '..');

test('HTML contract: index.html includes all 14 requested sections and FAQ bot', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const requiredIds = [
    'home',
    'about',
    'values',
    'accreditations',
    'milestones',
    'team',
    'admin-team',
    'benefits',
    'services',
    'advantages',
    'capabilities',
    'compliance',
    'faq',
    'location',
    'rfq-form',
    'subscribe-form',
    'faq-bot-launcher',
    'faq-bot-panel',
  ];

  for (const id of requiredIds) {
    assert.ok(html.includes(`id="${id}"`), `Missing section/element id="${id}" in index.html`);
  }
  assert.ok(html.includes('href="admin.html"'), 'index.html must link to admin.html');
});

test('SQL contract: schema.sql defines all 7 tables with RLS and seed.sql populates catalogs', () => {
  const schema = fs.readFileSync(path.join(ROOT, 'supabase', 'schema.sql'), 'utf8');
  const seed = fs.readFileSync(path.join(ROOT, 'supabase', 'seed.sql'), 'utf8');

  const tables = [
    'services',
    'calibration_capabilities',
    'milestones',
    'team_members',
    'faqs',
    'inquiries',
    'subscribers',
  ];

  for (const table of tables) {
    assert.match(schema, new RegExp(`CREATE TABLE IF NOT EXISTS public\\.${table}\\b`));
    assert.match(schema, new RegExp(`ALTER TABLE public\\.${table} ENABLE ROW LEVEL SECURITY`));
  }

  for (const seeded of ['services', 'calibration_capabilities', 'milestones', 'team_members', 'faqs']) {
    assert.match(seed, new RegExp(`INSERT INTO public\\.${seeded}\\b`));
  }
});

test('config guard: rejects empty or placeholder Supabase credentials and accepts valid URL + key', () => {
  assert.equal(isSupabaseConfigured({ url: '', anonKey: '' }), false);
  assert.equal(isSupabaseConfigured(EXAMPLE_CONFIG), false);
  assert.equal(
    isSupabaseConfigured({ url: 'https://abc123.supabase.co', anonKey: 'eyJhbGciOiJIUzI1NiJ9.demo' }),
    true
  );
});

test('asset contract: every local image referenced in HTML and seedData exists on disk', () => {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const htmlImages = [...html.matchAll(/assets\/images\/[a-zA-Z0-9_./-]+/g)].map((m) => m[0]);
  const seedImages = [
    ...SEED_SERVICES.map((s) => s.image_url).filter(Boolean),
    ...SEED_TEAM.map((m) => m.photo_url).filter(Boolean),
  ];
  const allAssets = [...new Set([...htmlImages, ...seedImages])];
  assert.ok(allAssets.length >= 16, `Expected at least 16 local image assets, found ${allAssets.length}`);

  for (const rel of allAssets) {
    const full = path.join(ROOT, rel);
    assert.ok(fs.existsSync(full), `Missing local image asset: ${rel}`);
    assert.ok(fs.statSync(full).size > 1000, `Image asset appears empty: ${rel}`);
  }
});
