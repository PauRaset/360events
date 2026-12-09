import Link from 'next/link';
import { GradientImage } from './GradientImage';
import { IconArrowRight } from './Icons';

/** Paleta de degradats per als placeholders, segons l'índex. */
const palettes = [
  { from: '#0A2A66', to: '#1E7BFF' },
  { from: '#1a1040', to: '#B14BFF' },
  { from: '#06283D', to: '#0C1122' },
  { from: '#0C1122', to: '#3D93FF' },
];

export function ArtistCard({
  slug,
  nom,
  tag,
  index = 0,
  foto,
  priority = false,
}: {
  slug: string;
  nom: string;
  tag: string;
  index?: number;
  foto?: string;
  priority?: boolean;
}) {
  const palette = palettes[index % palettes.length];

  return (
    <Link
      href={`/artistes/${slug}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[22px] border border-white/10 transition-colors duration-300 hover:border-electric/40"
    >
      <GradientImage
        alt={`Foto de ${nom}`}
        src={foto}
        from={palette.from}
        to={palette.to}
        priority={priority}
        className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
      />
      {/* Tractament duotono de marca + scrim inferior per a llegibilitat */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-electric/15 via-transparent to-magenta/15 mix-blend-soft-light" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-base/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 shadow-[0_0_60px_rgba(30,123,255,0.35)] transition-opacity duration-500 group-hover:opacity-100" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 sm:p-6">
        <div className="min-w-0">
          <p className="truncate text-[11px] font-semibold uppercase tracking-[0.18em] text-electric-bright">
            {tag}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold leading-tight text-white sm:text-2xl">
            {nom}
          </h3>
        </div>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-platinum backdrop-blur transition-all duration-300 group-hover:border-electric group-hover:bg-electric group-hover:text-white">
          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
