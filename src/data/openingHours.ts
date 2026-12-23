// Coffee Matters Christmas 2026 / New Year 2027 hours (Europe/London).
export const regularOpeningHours = [
  { day: 'Monday', hours: '7:00 – 16:00' },
  { day: 'Tuesday – Thursday', hours: '7:00 – 17:00' },
  { day: 'Friday', hours: '7:00 – 18:00' },
  { day: 'Saturday', hours: '7:30 – 18:00' },
  { day: 'Sunday', hours: '8:00 – 18:00' },
];

export const christmasOpeningHours = [
  { date: '2026-12-23', day: '23 Dec', label: 'Wednesday', hours: '7:00 – 17:00' },
  { date: '2026-12-24', day: '24 Dec', label: 'Christmas Eve', hours: '7:00 – 17:00' },
  { date: '2026-12-25', day: '25 Dec', label: 'Christmas Day', hours: '8:00 – 15:00' },
  { date: '2026-12-26', day: '26 Dec', label: 'Boxing Day', hours: '7:30 – 18:00' },
  { date: '2026-12-27', day: '27 Dec', label: 'Sunday', hours: '8:00 – 18:00' },
  { date: '2026-12-28', day: '28 Dec', label: 'Monday', hours: '7:00 – 16:00' },
  { date: '2026-12-29', day: '29 Dec', label: 'Tuesday', hours: '7:00 – 17:00' },
  { date: '2026-12-30', day: '30 Dec', label: 'Wednesday', hours: '7:00 – 17:00' },
  { date: '2026-12-31', day: '31 Dec', label: 'New Year’s Eve', hours: '7:00 – 17:00' },
  { date: '2027-01-01', day: '1 Jan', label: 'New Year’s Day', hours: '8:00 – 18:00' },
];

export function londonDate(now = new Date()): string {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)?.value ?? '';
  return `${part('year')}-${part('month')}-${part('day')}`;
}

export function isChristmasHours(date: string): boolean {
  return date >= '2026-12-23' && date <= '2027-01-01';
}
