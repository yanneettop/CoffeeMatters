import { useOpeningHours } from '@/hooks/useOpeningHours';
import { christmasOpeningHours } from '@/data/openingHours';

export default function ChristmasHours() {
  const { festive } = useOpeningHours();
  if (!festive) return null;

  return (
    <div id="christmas-opening-hours" className="scroll-mt-24 bg-[#742c35] text-white px-5 py-10 md:py-14">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-center font-display text-3xl md:text-4xl">Christmas Opening Hours</h2>
        <p className="mt-2 mb-6 text-center text-sm text-white/90">23 December – 1 January</p>
        <div className="grid gap-x-10 md:grid-cols-2">
          {christmasOpeningHours.map(({date, day, label, hours}) => (
            <div key={date} className="flex items-baseline justify-between gap-3 border-b border-white/25 py-3 text-sm md:text-base">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <span className="font-semibold">{day}</span>
                <span className="text-white/90">{label}</span>
              </div>
              <span className="shrink-0 tabular-nums">{hours}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center font-display text-lg">Merry Christmas &amp; Happy New Year!</p>
      </div>
    </div>
  );
}
