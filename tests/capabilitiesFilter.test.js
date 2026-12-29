import test from 'node:test';
import assert from 'node:assert/strict';
import { countByDiscipline, filterCapabilities } from '../js/modules/capabilitiesFilter.js';
import { SEED_CAPABILITIES } from '../js/data/seedData.js';

test('capabilitiesFilter: counts all 6 disciplines accurately', () => {
  const counts = countByDiscipline(SEED_CAPABILITIES);
  assert.equal(counts.all, SEED_CAPABILITIES.length);
  assert.ok(counts.dimensional >= 20);
  assert.ok(counts.electrical >= 20);
  assert.ok(counts.industrial >= 10);
  assert.ok(counts.temperature >= 15);
  assert.ok(counts['radio-frequency'] >= 15);
  assert.ok(counts.other >= 10);
});

test('capabilitiesFilter: filters by discipline, newOnly, and search query', () => {
  const rfNew = filterCapabilities(SEED_CAPABILITIES, {
    discipline: 'radio-frequency',
    newOnly: true,
  });
  assert.ok(rfNew.length >= 2);
  assert.ok(rfNew.every((item) => item.discipline === 'radio-frequency' && item.is_new));

  const queryMatch = filterCapabilities(SEED_CAPABILITIES, { query: '75 GHz' });
  assert.equal(queryMatch.length, 1);
  assert.match(queryMatch[0].instrument_name, /75 GHz/i);

  const notesMatch = filterCapabilities(SEED_CAPABILITIES, { query: 'ISO 6789' });
  assert.ok(notesMatch.length >= 1);
});

test('capabilitiesFilter: returns empty list cleanly for unmatched or empty collections', () => {
  assert.deepEqual(filterCapabilities([], { query: 'caliper' }), []);
  assert.deepEqual(
    filterCapabilities(SEED_CAPABILITIES, { query: 'nonexistent-instrument-xyz-999' }),
    []
  );
});
