/**
 * Calibration Capabilities Filtering & Search Logic
 *
 * Pure filter function kept separate from DOM rendering so search, discipline
 * filtering, and "New Capabilities Only" toggles are deterministic and testable.
 */

export function filterCapabilities(items, { discipline = 'all', query = '', newOnly = false } = {}) {
  const safeItems = Array.isArray(items) ? items : [];
  const normalizedDiscipline = String(discipline || 'all').trim().toLowerCase();
  const normalizedQuery = String(query || '').trim().toLowerCase();

  return safeItems.filter((item) => {
    if (normalizedDiscipline !== 'all' && item.discipline !== normalizedDiscipline) {
      return false;
    }
    if (newOnly && !item.is_new) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      item.instrument_name,
      item.discipline_label,
      item.discipline,
      item.notes,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

/**
 * Counts capabilities per discipline for filter pill badges.
 */
export function countByDiscipline(items) {
  const counts = { all: 0 };
  for (const item of Array.isArray(items) ? items : []) {
    counts.all += 1;
    counts[item.discipline] = (counts[item.discipline] || 0) + 1;
  }
  return counts;
}
