import { useOpeningHours } from '@/hooks/useOpeningHours';
import { christmasOpeningHours } from '@/data/openingHours';
import { SparklesCore } from '@/components/ui/sparkles';

export default function ChristmasHours() {
  const { festive } = useOpeningHours();
  if (!festive) return null;

  return (
    <div
      id="christmas-opening-hours"
      className="relative isolate overflow-hidden scroll-mt-24 text-white px-5 py-10 md:py-14"
      style={{
        background: 'linear-gradient(135deg, #A94A2F 0%, #8F3E28 50%, #A94A2F 100%)',
        backgroundSize: '200% 200%',
      }}
    >
      {/* Match the Instagram section's terracotta background. */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none motion-reduce:hidden">
        <SparklesCore
          id="christmas-hours-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1}
          particleDensity={30}
          particleColor="#ffffff"
          speed={1}
          className="w-full h-full"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-0 w-32 h-px bg-white/20" />
        <div className="absolute top-20 right-0 w-48 h-px bg-white/20" />
        <div className="absolute bottom-16 left-10 w-24 h-px bg-white/20" />
        <div className="absolute bottom-10 right-20 w-40 h-px bg-white/20" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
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
