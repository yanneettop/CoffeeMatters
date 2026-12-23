import { useEffect, useState } from 'react';
import { christmasOpeningHours, isChristmasHours, londonDate, regularOpeningHours } from '@/data/openingHours';

export function useOpeningHours() {
  const [date, setDate] = useState(londonDate);
  useEffect(() => {
    const refresh = () => setDate(londonDate());
    refresh();
    const interval = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);
  const festive = isChristmasHours(date);
  const openingHours = festive
    ? christmasOpeningHours.map(({day, label, hours}) => ({
        day: /Christmas|Boxing|New Year/.test(label) ? `${day} · ${label}` : day,
        hours,
      }))
    : regularOpeningHours;
  const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();
  const regularToday = regularOpeningHours[[4, 0, 1, 1, 1, 2, 3][weekday]];
  const today = festive ? christmasOpeningHours.find(row => row.date === date) : regularToday;
  return { festive, openingHours, today };
}
