import test from 'node:test';
import assert from 'node:assert/strict';
import { answerFaqQuery, tokenizeQuery } from '../js/modules/faqBotEngine.js';
import { SEED_FAQS } from '../js/data/seedData.js';

test('faqBotEngine: greets friendly hello and kumusta messages', () => {
  const res1 = answerFaqQuery('Hello!', SEED_FAQS);
  assert.equal(res1.matched, true);
  assert.equal(res1.category, 'Welcome');
  assert.match(res1.answer, /SONJU Metrology Solutions/i);

  const res2 = answerFaqQuery('Kamusta po', SEED_FAQS);
  assert.equal(res2.matched, true);
  assert.equal(res2.category, 'Welcome');
});

test('faqBotEngine: matches core English metrology questions accurately', () => {
  const isoRes = answerFaqQuery('Are you ISO 17025 accredited by DTI-PAB?', SEED_FAQS);
  assert.equal(isoRes.matched, true);
  assert.equal(isoRes.category, 'Accreditation');
  assert.match(isoRes.answer, /LA-2010-304B/);

  const scopeRes = answerFaqQuery('Can you calibrate 75 GHz RF spectrum analyzers?', SEED_FAQS);
  assert.equal(scopeRes.matched, true);
  assert.equal(scopeRes.category, 'Capabilities');
  assert.equal(scopeRes.ctaTarget, '#capabilities');

  const logisticsRes = answerFaqQuery('Do you offer rush or onsite calibration and pickup?', SEED_FAQS);
  assert.equal(logisticsRes.matched, true);
  assert.equal(logisticsRes.category, 'Logistics');
});

test('faqBotEngine: understands Taglish and Filipino queries via synonyms', () => {
  const locRes = answerFaqQuery('Saan po location ninyo at anong oras kayo bukas?', SEED_FAQS);
  assert.equal(locRes.matched, true);
  assert.equal(locRes.category, 'Location & Hours');
  assert.match(locRes.answer, /Biñan City, Laguna/i);

  const quoteRes = answerFaqQuery('Magkano po calibration quotation?', SEED_FAQS);
  assert.equal(quoteRes.matched, true);
  assert.equal(quoteRes.category, 'Quotations');
  assert.equal(quoteRes.ctaTarget, '#rfq-form');
});

test('faqBotEngine: handles empty, unmatched, emoji, and long inputs gracefully', () => {
  const emptyRes = answerFaqQuery('   ', SEED_FAQS);
  assert.equal(emptyRes.matched, false);

  const unmatchedRes = answerFaqQuery('quantum banana spaceship 💚🩶', SEED_FAQS);
  assert.equal(unmatchedRes.matched, false);
  assert.equal(unmatchedRes.category, 'Service Counselor');
  assert.equal(unmatchedRes.ctaTarget, '#rfq-form');

  const longUnbreakable = 'x'.repeat(2000);
  const stressRes = answerFaqQuery(longUnbreakable, SEED_FAQS);
  assert.equal(stressRes.matched, false);
});

test('faqBotEngine: tokenizeQuery expands synonyms and removes stop words', () => {
  const tokens = tokenizeQuery('Saan po ang office niyo?');
  assert.ok(tokens.includes('location'));
  assert.ok(!tokens.includes('po'));
  assert.ok(!tokens.includes('ang'));
});
