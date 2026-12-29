/**
 * Input Validators & Boundary Parsers
 *
 * Parses untrusted form or admin input into clean, validated shapes once
 * at the application boundary so downstream layers never guess or patch invalid data.
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ALLOWED_SERVICE_TYPES = Object.freeze([
  'Calibration',
  'Sales / Outsource',
  'Repair',
  'Training',
  'Onsite Calibration',
  'General Inquiry',
]);

export const ALLOWED_INQUIRY_STATUSES = Object.freeze([
  'new',
  'in_review',
  'quoted',
  'closed',
]);

export const ALLOWED_DISCIPLINES = Object.freeze({
  dimensional: 'Dimensional',
  electrical: 'Electrical',
  industrial: 'Industrial',
  temperature: 'Temperature',
  'radio-frequency': 'Radio Frequency',
  other: 'Other Capabilities',
});

export function normalizeEmail(raw) {
  return String(raw ?? '').trim().toLowerCase();
}

export function isValidEmail(raw) {
  const email = normalizeEmail(raw);
  return email.length >= 5 && email.length <= 254 && EMAIL_PATTERN.test(email);
}

export function sanitizeText(raw, maxLength = 500) {
  return String(raw ?? '').trim().replace(/\s+/g, ' ').slice(0, maxLength);
}

export function sanitizeMultiline(raw, maxLength = 2000) {
  return String(raw ?? '').trim().slice(0, maxLength);
}

/**
 * Validates and normalizes a Request for Quotation (RFQ) / Inquiry payload.
 */
export function validateInquiryInput(raw) {
  const errors = [];
  const full_name = sanitizeText(raw?.full_name, 120);
  const company = sanitizeText(raw?.company, 140);
  const email = normalizeEmail(raw?.email);
  const phone = sanitizeText(raw?.phone, 40);
  const service_type = sanitizeText(raw?.service_type || 'Calibration', 60);
  const message = sanitizeMultiline(raw?.message, 2000);
  const instruments = Array.isArray(raw?.instruments)
    ? [...new Set(raw.instruments.map((item) => sanitizeText(item, 120)).filter(Boolean))]
    : [];

  if (full_name.length < 2) {
    errors.push('Please enter your full name (at least 2 characters).');
  }
  if (!isValidEmail(email)) {
    errors.push('Please enter a valid email address.');
  }
  if (phone && !/^[0-9+\-()\s/]{7,40}$/.test(phone)) {
    errors.push('Phone number contains invalid characters.');
  }
  if (!ALLOWED_SERVICE_TYPES.includes(service_type)) {
    errors.push('Please choose a valid service category.');
  }
  if (message.length < 5) {
    errors.push('Please describe your calibration or inquiry details (at least 5 characters).');
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      full_name,
      company,
      email,
      phone,
      service_type,
      instruments,
      message,
    },
  };
}

/**
 * Validates a newsletter subscriber email.
 */
export function validateSubscriberInput(rawEmail) {
  const email = normalizeEmail(rawEmail);
  if (!isValidEmail(email)) {
    return {
      valid: false,
      errors: ['Please enter a valid email address to subscribe.'],
      data: null,
    };
  }
  return { valid: true, errors: [], data: { email } };
}

/**
 * Validates a new or updated FAQ entry from the Admin Portal.
 */
export function validateFaqInput(raw) {
  const errors = [];
  const category = sanitizeText(raw?.category || 'General', 60);
  const question = sanitizeText(raw?.question, 240);
  const answer = sanitizeMultiline(raw?.answer, 2000);
  const rawKeywords = Array.isArray(raw?.keywords)
    ? raw.keywords
    : String(raw?.keywords || '').split(',');
  const keywords = [
    ...new Set(
      rawKeywords
        .map((k) => sanitizeText(k, 40).toLowerCase())
        .filter((k) => k.length >= 2)
    ),
  ];
  const is_featured = Boolean(raw?.is_featured);

  if (question.length < 5) {
    errors.push('FAQ question must be at least 5 characters.');
  }
  if (answer.length < 10) {
    errors.push('FAQ answer must be at least 10 characters.');
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      category,
      question,
      answer,
      keywords,
      is_featured,
    },
  };
}

/**
 * Validates a new Calibration Capability instrument entry from the Admin Portal.
 */
export function validateCapabilityInput(raw) {
  const errors = [];
  const discipline = sanitizeText(raw?.discipline, 40).toLowerCase();
  const instrument_name = sanitizeText(raw?.instrument_name, 140);
  const notes = sanitizeText(raw?.notes, 240);
  const is_new = Boolean(raw?.is_new);

  if (!Object.prototype.hasOwnProperty.call(ALLOWED_DISCIPLINES, discipline)) {
    errors.push('Please select a valid metrology discipline.');
  }
  if (instrument_name.length < 2) {
    errors.push('Instrument name must be at least 2 characters.');
  }

  return {
    valid: errors.length === 0,
    errors,
    data: {
      discipline,
      discipline_label: ALLOWED_DISCIPLINES[discipline] || '',
      instrument_name,
      notes,
      is_new,
    },
  };
}

export function isValidInquiryStatus(status) {
  return ALLOWED_INQUIRY_STATUSES.includes(status);
}
