import { Marquee } from '@/components/ui/Marquee';

const WORDS = [
  'DJs',
  'Orquestres',
  'Veu en directe',
  'Casaments',
  'Festes majors',
  'So & Llums',
  'Espectacles',
  'Producció 360°',
];

export function MarqueeBand() {
  return (
    <section
      aria-hidden="true"
      className="relative border-y border-white/8 bg-base-2/40 py-6 sm:py-8"
    >
      <Marquee durationSec={38}>
        {WORDS.map((w) => (
          <span key={w} className="flex items-center">
            <span className="px-6 font-display text-2xl font-extrabold uppercase tracking-tight text-platinum/90 sm:px-9 sm:text-4xl">
              {w}
            </span>
            <span className="h-2 w-2 rounded-full bg-gradient-to-br from-electric to-magenta" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
