/**
 * Business Hours Calculator (Asia/Manila — UTC+8)
 *
 * Pure date calculation helper so the Location section accurately shows
 * whether SONJU Biñan Main Laboratory is currently open or closed.
 * Office hours: Monday–Friday, 09:00 AM – 05:00 PM PHT.
 */

export const OPEN_HOUR_PHT = 9;
export const CLOSE_HOUR_PHT = 17;

/**
 * Returns { isOpen, statusLabel, detailLabel } for a given Date instant.
 */
export function getBusinessHoursStatus(now = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });

  const parts = Object.fromEntries(
    formatter.formatToParts(now).map((part) => [part.type, part.value])
  );

  const weekday = parts.weekday;
  const hour = Number.parseInt(parts.hour, 10) % 24;
  const minute = Number.parseInt(parts.minute, 10);
  const totalMinutes = hour * 60 + minute;

  const isWeekend = weekday === 'Sat' || weekday === 'Sun';
  const isOpen =
    !isWeekend &&
    totalMinutes >= OPEN_HOUR_PHT * 60 &&
    totalMinutes < CLOSE_HOUR_PHT * 60;

  if (isOpen) {
    return {
      isOpen: true,
      statusLabel: 'Open now (Manila Time)',
      detailLabel: 'Mon – Fri: 09:00 AM – 05:00 PM PHT · Sat – Sun: Closed',
    };
  }

  return {
    isOpen: false,
    statusLabel: isWeekend
      ? 'Closed for the weekend (Manila Time)'
      : 'Currently closed (Manila Time)',
    detailLabel: 'Mon – Fri: 09:00 AM – 05:00 PM PHT · Sat – Sun: Closed',
  };
}
