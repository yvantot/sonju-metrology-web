/**
 * Unified Data Repository (Dependency Inversion Boundary)
 *
 * Exposes one clean async interface for both:
 *   1. Live Supabase (PostgreSQL) mode — when SUPABASE_CONFIG is provided
 *   2. Local Demo mode — persisted in storage (localStorage) with identical
 *      validation, error surfacing, and CRUD behavior
 *
 * Also manages persistent UI preferences (active filters) cleanly with
 * corrupt-storage detection so damaged state is never silently swallowed.
 */

import {
  SEED_CAPABILITIES,
  SEED_FAQS,
  SEED_MILESTONES,
  SEED_SERVICES,
  SEED_TEAM,
} from './seedData.js';
import {
  isValidInquiryStatus,
  validateCapabilityInput,
  validateFaqInput,
  validateInquiryInput,
  validateSubscriberInput,
} from '../utils/validators.js';

export const DEMO_STORE_KEY = 'sonju_metrology_demo_db_v2';
export const UI_PREFS_KEY = 'sonju_metrology_ui_prefs_v1';

export const DEFAULT_UI_PREFS = Object.freeze({
  capabilityDiscipline: 'all',
  capabilityNewOnly: false,
  milestoneEra: 'all',
  advantageTab: 'operational-efficiency',
});

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function createMemoryStorage() {
  const map = new Map();
  return {
    getItem: (key) => (map.has(key) ? map.get(key) : null),
    setItem: (key, val) => map.set(key, String(val)),
    removeItem: (key) => map.delete(key),
  };
}

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

export function generateReferenceCode(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SNJ-${y}${m}${d}-${rand}`;
}

function createDefaultDemoDb() {
  return {
    services: clone(SEED_SERVICES),
    capabilities: clone(SEED_CAPABILITIES),
    milestones: clone(SEED_MILESTONES),
    team: clone(SEED_TEAM),
    faqs: clone(SEED_FAQS),
    inquiries: [
      {
        id: 'inq-sample-01',
        reference_code: 'SNJ-20260401-DEMO',
        full_name: 'Engr. Marco Villanueva',
        company: 'Laguna Precision Electronics Corp.',
        email: 'qa.lead@example.ph',
        phone: '0917-555-0192',
        service_type: 'Calibration',
        instruments: ['8.5 Digit Multimeter', 'Oscilloscope', 'Caliper'],
        message: 'Requesting annual ISO/IEC 17025:2017 calibration quote for 12 lab instruments.',
        status: 'new',
        created_at: '2026-04-01T02:15:00.000Z',
        updated_at: '2026-04-01T02:15:00.000Z',
      },
    ],
    subscribers: [
      {
        id: 'sub-sample-01',
        email: 'metrology.updates@example.ph',
        created_at: '2026-04-01T01:00:00.000Z',
      },
    ],
  };
}

/**
 * Loads UI preferences safely from storage. Reports corruption explicitly via callback.
 */
export function loadUiPreferences(storage, { onCorrupt } = {}) {
  if (!storage) return { ...DEFAULT_UI_PREFS };
  const raw = storage.getItem(UI_PREFS_KEY);
  if (!raw) return { ...DEFAULT_UI_PREFS };

  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      throw new Error('Stored UI preferences must be a JSON object.');
    }
    return {
      capabilityDiscipline:
        typeof parsed.capabilityDiscipline === 'string'
          ? parsed.capabilityDiscipline
          : DEFAULT_UI_PREFS.capabilityDiscipline,
      capabilityNewOnly:
        typeof parsed.capabilityNewOnly === 'boolean'
          ? parsed.capabilityNewOnly
          : DEFAULT_UI_PREFS.capabilityNewOnly,
      milestoneEra:
        typeof parsed.milestoneEra === 'string'
          ? parsed.milestoneEra
          : DEFAULT_UI_PREFS.milestoneEra,
      advantageTab:
        typeof parsed.advantageTab === 'string'
          ? parsed.advantageTab
          : DEFAULT_UI_PREFS.advantageTab,
    };
  } catch (error) {
    if (typeof onCorrupt === 'function') {
      onCorrupt(error);
    }
    return { ...DEFAULT_UI_PREFS };
  }
}

export function saveUiPreferences(storage, prefs) {
  if (!storage) return;
  const payload = {
    capabilityDiscipline: String(prefs.capabilityDiscipline || DEFAULT_UI_PREFS.capabilityDiscipline),
    capabilityNewOnly: Boolean(prefs.capabilityNewOnly),
    milestoneEra: String(prefs.milestoneEra || DEFAULT_UI_PREFS.milestoneEra),
    advantageTab: String(prefs.advantageTab || DEFAULT_UI_PREFS.advantageTab),
  };
  storage.setItem(UI_PREFS_KEY, JSON.stringify(payload));
}

export function createRepository({
  supabaseClient = null,
  storage = typeof globalThis !== 'undefined' && globalThis.localStorage
    ? globalThis.localStorage
    : createMemoryStorage(),
  clock = () => new Date(),
} = {}) {
  const mode = supabaseClient ? 'supabase' : 'demo';
  let lastStorageWarning = '';

  function readDemoDb() {
    const raw = storage.getItem(DEMO_STORE_KEY);
    if (!raw) {
      const fresh = createDefaultDemoDb();
      storage.setItem(DEMO_STORE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.faqs)) {
        throw new Error('Demo store JSON is missing required collections.');
      }
      return parsed;
    } catch (error) {
      // Quarantine corrupt string instead of silently erasing user data
      lastStorageWarning = `Recovered from corrupt local demo storage (${error.message}). Previous raw value was backed up.`;
      try {
        storage.setItem(`${DEMO_STORE_KEY}_corrupt_backup`, raw);
      } catch {
        // Ignore secondary quota errors
      }
      const fresh = createDefaultDemoDb();
      storage.setItem(DEMO_STORE_KEY, JSON.stringify(fresh));
      return fresh;
    }
  }

  function writeDemoDb(db) {
    storage.setItem(DEMO_STORE_KEY, JSON.stringify(db));
  }

  return {
    mode,

    getStorageWarning() {
      return lastStorageWarning;
    },

    getPreferences(options) {
      return loadUiPreferences(storage, options);
    },

    savePreferences(prefs) {
      saveUiPreferences(storage, prefs);
    },

    async getPublicCatalog() {
      if (mode === 'supabase') {
        const [services, capabilities, milestones, team, faqs] = await Promise.all([
          supabaseClient.select('services', { order: 'sort_order.asc' }),
          supabaseClient.select('calibration_capabilities', { order: 'discipline.asc,sort_order.asc' }),
          supabaseClient.select('milestones', { order: 'year.asc' }),
          supabaseClient.select('team_members', { order: 'department.asc,sort_order.asc' }),
          supabaseClient.select('faqs', { order: 'is_featured.desc,sort_order.asc' }),
        ]);

        return {
          services: services?.length ? services : clone(SEED_SERVICES),
          capabilities: capabilities?.length ? capabilities : clone(SEED_CAPABILITIES),
          milestones: milestones?.length ? milestones : clone(SEED_MILESTONES),
          team: team?.length ? team : clone(SEED_TEAM),
          faqs: faqs?.length ? faqs : clone(SEED_FAQS),
        };
      }

      const db = readDemoDb();
      return {
        services: clone(db.services),
        capabilities: clone(db.capabilities),
        milestones: clone(db.milestones).sort((a, b) => a.year - b.year),
        team: clone(db.team),
        faqs: clone(db.faqs),
      };
    },

    async submitInquiry(rawInput) {
      const check = validateInquiryInput(rawInput);
      if (!check.valid) {
        throw new Error(check.errors.join(' '));
      }

      const now = clock();
      const record = {
        ...check.data,
        reference_code: generateReferenceCode(now),
        status: 'new',
      };

      if (mode === 'supabase') {
        // Use return=minimal because anon role has INSERT-only RLS policy on inquiries
        await supabaseClient.insert('inquiries', record, { returning: false });
        return {
          ...record,
          created_at: now.toISOString(),
        };
      }

      const db = readDemoDb();
      const saved = {
        id: generateId('inq'),
        ...record,
        created_at: now.toISOString(),
        updated_at: now.toISOString(),
      };
      db.inquiries.unshift(saved);
      writeDemoDb(db);
      return clone(saved);
    },

    async subscribeNewsletter(rawEmail) {
      const check = validateSubscriberInput(rawEmail);
      if (!check.valid) {
        throw new Error(check.errors.join(' '));
      }

      const now = clock();

      if (mode === 'supabase') {
        try {
          await supabaseClient.insert('subscribers', { email: check.data.email }, { returning: false });
          return { email: check.data.email, alreadySubscribed: false };
        } catch (error) {
          if (error.status === 409 || error.code === '23505') {
            return { email: check.data.email, alreadySubscribed: true };
          }
          throw error;
        }
      }

      const db = readDemoDb();
      const exists = db.subscribers.some((s) => s.email === check.data.email);
      if (exists) {
        return { email: check.data.email, alreadySubscribed: true };
      }

      db.subscribers.unshift({
        id: generateId('sub'),
        email: check.data.email,
        created_at: now.toISOString(),
      });
      writeDemoDb(db);
      return { email: check.data.email, alreadySubscribed: false };
    },

    // --- Admin Portal Operations ---

    async listInquiries() {
      if (mode === 'supabase') {
        return supabaseClient.select('inquiries', { order: 'created_at.desc' });
      }
      return clone(readDemoDb().inquiries);
    },

    async updateInquiryStatus(id, status) {
      if (!isValidInquiryStatus(status)) {
        throw new Error(`Invalid inquiry status: ${status}`);
      }
      if (mode === 'supabase') {
        const rows = await supabaseClient.update('inquiries', id, { status });
        return rows?.[0] || { id, status };
      }
      const db = readDemoDb();
      const target = db.inquiries.find((item) => item.id === id);
      if (!target) throw new Error('Inquiry record not found.');
      target.status = status;
      target.updated_at = clock().toISOString();
      writeDemoDb(db);
      return clone(target);
    },

    async deleteInquiry(id) {
      if (mode === 'supabase') {
        await supabaseClient.remove('inquiries', id);
        return;
      }
      const db = readDemoDb();
      db.inquiries = db.inquiries.filter((item) => item.id !== id);
      writeDemoDb(db);
    },

    async listSubscribers() {
      if (mode === 'supabase') {
        return supabaseClient.select('subscribers', { order: 'created_at.desc' });
      }
      return clone(readDemoDb().subscribers);
    },

    async deleteSubscriber(id) {
      if (mode === 'supabase') {
        await supabaseClient.remove('subscribers', id);
        return;
      }
      const db = readDemoDb();
      db.subscribers = db.subscribers.filter((item) => item.id !== id);
      writeDemoDb(db);
    },

    async listFaqs() {
      if (mode === 'supabase') {
        return supabaseClient.select('faqs', { order: 'is_featured.desc,sort_order.asc' });
      }
      return clone(readDemoDb().faqs);
    },

    async createFaq(rawInput) {
      const check = validateFaqInput(rawInput);
      if (!check.valid) {
        throw new Error(check.errors.join(' '));
      }
      if (mode === 'supabase') {
        const rows = await supabaseClient.insert('faqs', check.data, { returning: true });
        return rows?.[0] || check.data;
      }
      const db = readDemoDb();
      const created = {
        id: generateId('faq'),
        ...check.data,
        sort_order: db.faqs.length + 1,
        created_at: clock().toISOString(),
        updated_at: clock().toISOString(),
      };
      db.faqs.push(created);
      writeDemoDb(db);
      return clone(created);
    },

    async deleteFaq(id) {
      if (mode === 'supabase') {
        await supabaseClient.remove('faqs', id);
        return;
      }
      const db = readDemoDb();
      db.faqs = db.faqs.filter((item) => item.id !== id);
      writeDemoDb(db);
    },

    async listCapabilities() {
      if (mode === 'supabase') {
        return supabaseClient.select('calibration_capabilities', {
          order: 'discipline.asc,sort_order.asc',
        });
      }
      return clone(readDemoDb().capabilities);
    },

    async createCapability(rawInput) {
      const check = validateCapabilityInput(rawInput);
      if (!check.valid) {
        throw new Error(check.errors.join(' '));
      }
      if (mode === 'supabase') {
        const rows = await supabaseClient.insert('calibration_capabilities', check.data, {
          returning: true,
        });
        return rows?.[0] || check.data;
      }
      const db = readDemoDb();
      const duplicate = db.capabilities.some(
        (c) =>
          c.discipline === check.data.discipline &&
          c.instrument_name.toLowerCase() === check.data.instrument_name.toLowerCase()
      );
      if (duplicate) {
        throw new Error('This instrument already exists in the selected discipline.');
      }
      const created = {
        id: generateId('cap'),
        ...check.data,
        sort_order: db.capabilities.length + 1,
      };
      db.capabilities.push(created);
      writeDemoDb(db);
      return clone(created);
    },

    async deleteCapability(id) {
      if (mode === 'supabase') {
        await supabaseClient.remove('calibration_capabilities', id);
        return;
      }
      const db = readDemoDb();
      db.capabilities = db.capabilities.filter((item) => item.id !== id);
      writeDemoDb(db);
    },

    resetDemoData() {
      if (mode !== 'demo') return;
      const fresh = createDefaultDemoDb();
      writeDemoDb(fresh);
    },
  };
}
