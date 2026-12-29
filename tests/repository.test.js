import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createRepository,
  DEMO_STORE_KEY,
  UI_PREFS_KEY,
} from '../js/data/repository.js';
import { answerFaqQuery } from '../js/modules/faqBotEngine.js';

function createBackingStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: (k) => store.delete(k),
    dump: () => store,
  };
}

test('repository E2E + cold-restart persistence: domain records and UI preferences survive fresh boot', async () => {
  const backingStorage = createBackingStorage();
  const fixedClock = () => new Date('2026-05-15T04:00:00.000Z');

  // Session 1: mutate every persistent UI preference and perform full CRUD flows
  const repo1 = createRepository({ storage: backingStorage, clock: fixedClock });
  assert.equal(repo1.mode, 'demo');

  const nonDefaultPrefs = {
    capabilityDiscipline: 'radio-frequency',
    capabilityNewOnly: true,
    milestoneEra: '2023-2026',
    advantageTab: 'sustainability-digital',
  };
  repo1.savePreferences(nonDefaultPrefs);

  const submitted = await repo1.submitInquiry({
    full_name: 'Engr. Carlo Mendoza',
    company: 'Semicon Test Lab PH',
    email: 'carlo@semicon.ph',
    phone: '0917-888-1234',
    service_type: 'Onsite Calibration',
    instruments: ['Spectrum Analyzer', 'Torque Driver, Wrench, and Meter'],
    message: 'Need onsite calibration for 6 units in Biñan Laguna.',
  });
  assert.match(submitted.reference_code, /^SNJ-20260515-/);
  await repo1.updateInquiryStatus(submitted.id, 'quoted');

  const sub1 = await repo1.subscribeNewsletter('updates@semicon.ph');
  assert.equal(sub1.alreadySubscribed, false);
  const subDup = await repo1.subscribeNewsletter('UPDATES@semicon.ph');
  assert.equal(subDup.alreadySubscribed, true);

  const newFaq = await repo1.createFaq({
    category: 'Branches',
    question: 'When does the Pampanga satellite laboratory open?',
    answer: 'Our Pampanga satellite laboratory is scheduled to open soon to expand Luzon coverage.',
    keywords: 'pampanga, branch, satellite, luzon',
    is_featured: true,
  });

  const newCap = await repo1.createCapability({
    discipline: 'other',
    instrument_name: 'Particle Counter',
    notes: 'Cleanroom ISO 14644 airborne particle verification',
    is_new: true,
  });

  // Session 2: cold restart with a brand new repository instance on the same storage
  const repo2 = createRepository({ storage: backingStorage, clock: fixedClock });

  assert.deepEqual(repo2.getPreferences(), nonDefaultPrefs);

  const inquiries = await repo2.listInquiries();
  const persistedInq = inquiries.find((i) => i.id === submitted.id);
  assert.ok(persistedInq);
  assert.equal(persistedInq.status, 'quoted');
  assert.deepEqual(persistedInq.instruments, [
    'Spectrum Analyzer',
    'Torque Driver, Wrench, and Meter',
  ]);

  // Cross-feature seam: FAQ added in admin is immediately answerable by the FAQ bot after cold restart
  const catalog = await repo2.getPublicCatalog();
  const botAnswer = answerFaqQuery('Tell me about the Pampanga branch', catalog.faqs);
  assert.equal(botAnswer.matched, true);
  assert.match(botAnswer.answer, /Pampanga satellite laboratory/i);

  assert.ok(catalog.capabilities.some((c) => c.id === newCap.id && c.is_new === true));

  // Duplicate capability guard & clean deletion of created items
  await assert.rejects(
    () =>
      repo2.createCapability({
        discipline: 'other',
        instrument_name: 'particle counter',
      }),
    /already exists/i
  );

  await repo2.deleteFaq(newFaq.id);
  await repo2.deleteCapability(newCap.id);
  await repo2.deleteInquiry(submitted.id);
  assert.equal((await repo2.listInquiries()).some((i) => i.id === submitted.id), false);
});

test('repository corruption path: quarantines corrupt JSON without silent data loss', async () => {
  const backingStorage = createBackingStorage();
  backingStorage.setItem(DEMO_STORE_KEY, '{corrupt json!!!');
  backingStorage.setItem(UI_PREFS_KEY, 'not-an-object');

  let corruptPrefsDetected = false;
  const repo = createRepository({ storage: backingStorage });

  const prefs = repo.getPreferences({
    onCorrupt: () => {
      corruptPrefsDetected = true;
    },
  });
  assert.equal(corruptPrefsDetected, true);
  assert.equal(prefs.capabilityDiscipline, 'all');

  const catalog = await repo.getPublicCatalog();
  assert.ok(catalog.services.length === 4);
  assert.match(repo.getStorageWarning(), /Recovered from corrupt local demo storage/i);
  assert.equal(backingStorage.getItem(`${DEMO_STORE_KEY}_corrupt_backup`), '{corrupt json!!!');
});
