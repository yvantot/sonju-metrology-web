import test from 'node:test';
import assert from 'node:assert/strict';
import { getBusinessHoursStatus } from '../js/modules/businessHours.js';

test('businessHours: reports Open during Manila weekday office hours (09:00–16:59 PHT)', () => {
  // 2026-04-06 is Monday. 09:00 PHT = 01:00 UTC.
  const monOpen = getBusinessHoursStatus(new Date('2026-04-06T01:00:00Z'));
  assert.equal(monOpen.isOpen, true);
  assert.match(monOpen.statusLabel, /Open now/i);

  // Friday 16:59 PHT = 08:59 UTC
  const friBeforeClose = getBusinessHoursStatus(new Date('2026-04-10T08:59:00Z'));
  assert.equal(friBeforeClose.isOpen, true);
});

test('businessHours: reports Closed outside weekday hours and on weekends', () => {
  // Monday 08:59 PHT = 00:59 UTC
  const monTooEarly = getBusinessHoursStatus(new Date('2026-04-06T00:59:00Z'));
  assert.equal(monTooEarly.isOpen, false);

  // Friday 17:00 PHT = 09:00 UTC
  const friClosed = getBusinessHoursStatus(new Date('2026-04-10T09:00:00Z'));
  assert.equal(friClosed.isOpen, false);

  // Saturday 11:00 PHT = 03:00 UTC
  const satClosed = getBusinessHoursStatus(new Date('2026-04-11T03:00:00Z'));
  assert.equal(satClosed.isOpen, false);
  assert.match(satClosed.statusLabel, /weekend/i);
});
