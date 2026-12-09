import Link from 'next/link';
import { GradientImage } from './GradientImage';
import { IconArrowRight } from './Icons';

/** Degradats de placeholder (blaus de marca) segons índex. */
const palettes = [
  { from: '#002B7F', to: '#00B4FF' },
  { from: '#0B1D3D', to: '#0062D6' },
  { from: '#07142E', to: '#1E86F0' },
  { from: '#0049C4', to: '#00B4FF' },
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
      className="group relative block aspect-[4/5] overflow-hidden rounded-[24px] bg-ink-2 shadow-lift-soft ring-1 ring-ink/[0.06] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
    >
      <div className="photo photo-scrim absolute inset-0">
        <GradientImage
          alt={`Foto de ${nom}`}
          src={foto}
          from={palette.from}
          to={palette.to}
          priority={priority}
          className="transition-transform duration-[1100ms] ease-out group-hover:scale-[1.08]"
        />
      </div>

      {/* Filet càlid que apareix a dalt en hover */}
      <span className="absolute inset-x-5 top-0 z-10 h-1 origin-left scale-x-0 rounded-b-full bg-warm-wash transition-transform duration-500 group-hover:scale-x-100" />

      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2.5 p-4 sm:p-6">
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-sky sm:text-[0.8rem]">{tag}</p>
          <h3 className="mt-1 font-display text-[1rem] font-extrabold leading-[1.1] text-white sm:text-[1.6rem]">
            {nom}
          </h3>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-ink transition-all duration-300 group-hover:bg-blue group-hover:text-white sm:h-11 sm:w-11">
          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
