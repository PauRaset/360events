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
    <section aria-hidden="true" className="section-dark relative py-7 sm:py-9">
      <Marquee durationSec={34}>
        {WORDS.map((w, i) => (
          <span key={w} className="flex items-center">
            <span className="px-7 font-display text-3xl font-extrabold tracking-tight text-white sm:px-10 sm:text-5xl">
              {w}
            </span>
            <span
              className={`h-2.5 w-2.5 rounded-full ${i % 2 === 0 ? 'bg-sky' : 'bg-coral'}`}
            />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
