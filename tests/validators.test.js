import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isValidInquiryStatus,
  validateCapabilityInput,
  validateFaqInput,
  validateInquiryInput,
  validateSubscriberInput,
} from '../js/utils/validators.js';
import { escapeHtml, getInitials } from '../js/utils/dom.js';

test('validators: accepts clean RFQ payload and deduplicates instruments', () => {
  const res = validateInquiryInput({
    full_name: '  Engr. Ana Reyes  ',
    company: 'Laguna Micro Corp',
    email: 'ANA.REYES@Company.PH ',
    phone: '(049) 591-0807',
    service_type: 'Calibration',
    instruments: ['Caliper', 'Caliper', '  Oscilloscope  ', ''],
    message: 'Need ISO 17025 calibration for 4 calipers and 1 oscilloscope.',
  });

  assert.equal(res.valid, true);
  assert.equal(res.data.full_name, 'Engr. Ana Reyes');
  assert.equal(res.data.email, 'ana.reyes@company.ph');
  assert.deepEqual(res.data.instruments, ['Caliper', 'Oscilloscope']);
});

test('validators: rejects invalid RFQ inputs with explicit errors', () => {
  const res = validateInquiryInput({
    full_name: 'A',
    email: 'not-an-email',
    phone: 'abc<script>',
    service_type: 'UnknownService',
    message: 'Hi',
  });

  assert.equal(res.valid, false);
  assert.equal(res.errors.length, 5);
});

test('validators: validates subscriber, FAQ, capability, and status boundaries', () => {
  assert.equal(validateSubscriberInput('qa@sonju.ph').valid, true);
  assert.equal(validateSubscriberInput('bad@').valid, false);

  const faqOk = validateFaqInput({
    category: 'Logistics',
    question: 'Do you serve Cebu industrial parks?',
    answer: 'Yes, our Cebu satellite laboratory serves clients across Visayas.',
    keywords: 'cebu, visayas, satellite, cebu',
    is_featured: true,
  });
  assert.equal(faqOk.valid, true);
  assert.deepEqual(faqOk.data.keywords, ['cebu', 'visayas', 'satellite']);

  const faqBad = validateFaqInput({ question: 'No', answer: 'Short' });
  assert.equal(faqBad.valid, false);

  const capOk = validateCapabilityInput({
    discipline: 'industrial',
    instrument_name: 'Flow Meter',
    notes: 'Planned expansion scope',
    is_new: true,
  });
  assert.equal(capOk.valid, true);
  assert.equal(capOk.data.discipline_label, 'Industrial');

  const capBad = validateCapabilityInput({ discipline: 'invalid', instrument_name: 'X' });
  assert.equal(capBad.valid, false);

  assert.equal(isValidInquiryStatus('quoted'), true);
  assert.equal(isValidInquiryStatus('hacked'), false);
});

test('dom utils: escapes HTML against XSS and formats initials cleanly', () => {
  assert.equal(
    escapeHtml('<img src=x onerror="alert(1)">'),
    '&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'
  );
  assert.equal(getInitials('Ma. Victoria Juson'), 'VJ');
  assert.equal(getInitials('John Erwin Juson'), 'JJ');
  assert.equal(getInitials(''), 'SM');
});
