/**
 * Simple FAQ Bot Engine (Pure Domain Logic)
 *
 * Matches English and Taglish/Filipino user questions against the FAQ knowledge base
 * loaded from Supabase (or local seed data). Designed with zero DOM dependencies
 * so it can be unit-tested exhaustively and reused anywhere.
 */

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'can', 'could',
  'how', 'what', 'where', 'when', 'who', 'why', 'to', 'of', 'in', 'on', 'for', 'with',
  'and', 'or', 'at', 'by', 'from', 'about', 'your', 'you', 'we', 'i', 'me', 'my', 'our',
  'po', 'ba', 'ang', 'ng', 'sa', 'mga', 'na', 'niyo', 'ninyo', 'kayo', 'may', 'meron',
  'ano', 'paano', 'kailan',
]);

/**
 * Taglish / colloquial synonym table so Filipino and English inquiries map cleanly.
 */
const SYNONYMS = new Map([
  ['saan', 'location'],
  ['nasaan', 'location'],
  ['loc', 'location'],
  ['lugar', 'location'],
  ['office', 'location'],
  ['lab', 'location'],
  ['laboratory', 'location'],
  ['magkano', 'quotation'],
  ['presyo', 'quotation'],
  ['rates', 'quotation'],
  ['rate', 'quotation'],
  ['price', 'quotation'],
  ['pricing', 'quotation'],
  ['cost', 'quotation'],
  ['quote', 'quotation'],
  ['rfq', 'quotation'],
  ['oras', 'hours'],
  ['bukas', 'hours'],
  ['open', 'hours'],
  ['schedule', 'hours'],
  ['cert', 'accreditation'],
  ['certs', 'accreditation'],
  ['certificate', 'accreditation'],
  ['certified', 'accreditation'],
  ['pab', 'accreditation'],
  ['dti', 'accreditation'],
  ['iso', 'accreditation'],
  ['17025', 'accreditation'],
  ['onelab', 'accreditation'],
  ['pickup', 'logistics'],
  ['delivery', 'logistics'],
  ['onsite', 'logistics'],
  ['rush', 'logistics'],
  ['urgent', 'logistics'],
  ['tawag', 'quotation'],
  ['contact', 'quotation'],
  ['email', 'quotation'],
  ['phone', 'quotation'],
  ['ayusin', 'repair'],
  ['sira', 'repair'],
  ['fix', 'repair'],
  ['turo', 'training'],
  ['seminar', 'training'],
  ['workshop', 'training'],
  ['rf', 'radio'],
  ['ghz', 'radio'],
  ['caliper', 'dimensional'],
  ['micrometer', 'dimensional'],
  ['multimeter', 'electrical'],
  ['dmm', 'electrical'],
  ['torque', 'industrial'],
  ['scale', 'industrial'],
  ['pressure', 'industrial'],
  ['thermometer', 'temperature'],
  ['oven', 'temperature'],
  ['autoclave', 'temperature'],
]);

const GREETING_PATTERN = /^(hi|hello|hey|good\s*(morning|afternoon|evening)|kumusta|kamusta|mabuhay)\b/i;

/**
 * Tokenizes a sentence into normalized lowercase keywords, applying synonyms.
 */
export function tokenizeQuery(text) {
  const cleaned = String(text ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9\s/-]/g, ' ')
    .replace(/[/-]/g, ' ')
    .trim();

  if (!cleaned) return [];

  const tokens = [];
  for (const rawWord of cleaned.split(/\s+/)) {
    if (rawWord.length < 2 || STOP_WORDS.has(rawWord)) continue;
    tokens.push(rawWord);
    const synonym = SYNONYMS.get(rawWord);
    if (synonym && synonym !== rawWord) {
      tokens.push(synonym);
    }
  }
  return [...new Set(tokens)];
}

/**
 * Scores a single FAQ item against user tokens.
 */
function scoreFaqItem(faq, queryLower, tokens) {
  const questionLower = String(faq.question || '').toLowerCase();
  const categoryLower = String(faq.category || '').toLowerCase();
  const answerLower = String(faq.answer || '').toLowerCase();
  const keywords = Array.isArray(faq.keywords)
    ? faq.keywords.map((k) => String(k).toLowerCase())
    : [];

  let score = 0;

  if (questionLower === queryLower) {
    return 100;
  }

  for (const token of tokens) {
    if (keywords.some((kw) => kw === token)) {
      score += 6;
    } else if (keywords.some((kw) => kw.includes(token) || token.includes(kw))) {
      score += 4;
    }

    if (categoryLower.includes(token)) {
      score += 3;
    }
    if (questionLower.includes(token)) {
      score += 3;
    }
    if (answerLower.includes(token)) {
      score += 1;
    }
  }

  return score;
}

/**
 * Resolves a user message against the FAQ knowledge base.
 * Always returns a structured response: { matched, answer, category, confidence, suggestions, ctaTarget }.
 */
export function answerFaqQuery(userInput, faqs = []) {
  const trimmed = String(userInput ?? '').trim();
  const safeFaqs = Array.isArray(faqs) ? faqs : [];

  if (!trimmed) {
    return {
      matched: false,
      category: 'Prompt',
      answer:
        'Type a question about our calibration scope, ISO/IEC 17025:2017 accreditation, turnaround time, location, or quotation process.',
      confidence: 0,
      suggestions: safeFaqs.slice(0, 3).map((f) => f.question),
      ctaTarget: null,
    };
  }

  if (GREETING_PATTERN.test(trimmed) && trimmed.split(/\s+/).length <= 4) {
    return {
      matched: true,
      category: 'Welcome',
      answer:
        'Hello! Welcome to SONJU Metrology Solutions Inc. Ask me anything about our ISO/IEC 17025:2017 calibration services, instrument scope, onsite/pick-up options, or Biñan & Cebu laboratory locations.',
      confidence: 1,
      suggestions: safeFaqs.slice(0, 3).map((f) => f.question),
      ctaTarget: null,
    };
  }

  const tokens = tokenizeQuery(trimmed);
  if (tokens.length === 0 || safeFaqs.length === 0) {
    return buildFallbackResponse(safeFaqs);
  }

  const queryLower = trimmed.toLowerCase();
  const ranked = safeFaqs
    .map((faq) => ({ faq, score: scoreFaqItem(faq, queryLower, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  if (ranked.length === 0 || ranked[0].score < 3) {
    return buildFallbackResponse(safeFaqs);
  }

  const best = ranked[0];
  const related = ranked
    .slice(1, 3)
    .map((entry) => entry.faq.question);

  const ctaTarget =
    best.faq.category === 'Quotations' || best.faq.category === 'Services'
      ? '#rfq-form'
      : best.faq.category === 'Capabilities'
        ? '#capabilities'
        : best.faq.category === 'Location & Hours'
          ? '#location'
          : null;

  return {
    matched: true,
    category: best.faq.category,
    question: best.faq.question,
    answer: best.faq.answer,
    confidence: Math.min(1, Number((best.score / 12).toFixed(2))),
    suggestions: related,
    ctaTarget,
  };
}

function buildFallbackResponse(faqs) {
  return {
    matched: false,
    category: 'Service Counselor',
    answer:
      'I could not find an exact FAQ match for that question. Our Service Counselors can help you directly at admin@sonju.ph, (049) 591-0807 / 0917-170-0815, or through the Request for Quotation form below.',
    confidence: 0,
    suggestions: faqs.slice(0, 3).map((f) => f.question),
    ctaTarget: '#rfq-form',
  };
}
