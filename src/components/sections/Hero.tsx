'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { GradientImage } from '@/components/ui/GradientImage';
import { IconArrowRight } from '@/components/ui/Icons';

export type HeroArtista = {
  slug: string;
  nom: string;
  categoria: string;
  foto: string | null;
};

const PALETTE = [
  { from: '#0A2A66', to: '#1E7BFF' },
  { from: '#1a1040', to: '#3D93FF' },
  { from: '#06283D', to: '#0C1122' },
];

function ArtistTile({
  a,
  i,
  float,
  className = '',
}: {
  a: HeroArtista;
  i: number;
  float: boolean;
  className?: string;
}) {
  const pal = PALETTE[i % PALETTE.length];
  return (
    <motion.div
      className={className}
      animate={float ? { y: [0, -6, 0] } : undefined}
      transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
    >
      <Link
        href={`/artistes/${a.slug}`}
        className="group relative block h-full w-full overflow-hidden rounded-[22px] border border-white/10 shadow-glow-lg"
      >
        <GradientImage
          alt={`Foto de ${a.nom}`}
          src={a.foto ?? undefined}
          from={pal.from}
          to={pal.to}
          sizes="(max-width: 1024px) 80vw, 30vw"
          className="transition-transform duration-[900ms] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/25 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-electric-bright">
            {a.categoria}
          </p>
          <p className="mt-0.5 font-display text-lg font-bold leading-tight text-white">
            {a.nom}
          </p>
        </div>
        <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-base/50 text-platinum opacity-0 backdrop-blur transition group-hover:opacity-100">
          <IconArrowRight className="h-4 w-4" />
        </span>
      </Link>
    </motion.div>
  );
}

export function Hero({ artistes }: { artistes: HeroArtista[] }) {
  const reduce = useReducedMotion() ?? false;
  const float = !reduce;
  const hasDeck = artistes.length >= 1;
  const deck = artistes.slice(0, 3);

  const ease = [0.21, 0.6, 0.35, 1] as const;
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section className="relative overflow-hidden">
      {/* Ambient stage light */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-base-2 via-base to-base" />
        <div className="absolute left-1/2 top-[-20%] h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(30,123,255,0.22),transparent_60%)] blur-2xl" />
        <div className="absolute right-[-10%] top-[10%] h-[50%] w-[40%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(140,90,255,0.16),transparent_60%)] blur-3xl" />
        <div className="absolute inset-0 bg-grid-faint [background-size:64px_64px] opacity-30" />
      </div>

      <div className="container-page relative grid min-h-[92svh] items-center gap-12 pb-20 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-24 lg:pt-32">
        {/* Left — message */}
        <div className="max-w-xl">
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-silver backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electric-bright opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-electric-bright" />
            </span>
            Artistes i producció a Catalunya
          </motion.span>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 font-display text-[clamp(2.6rem,6.4vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.02em] text-platinum"
          >
            La teva festa,
            <br />
            una experiència
            <span className="relative ml-3 inline-block">
              <span className="heading-gradient">360°</span>
              <span className="absolute -bottom-1 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-electric to-electric-bright" />
            </span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-lg text-base leading-relaxed text-text-gray sm:text-lg"
          >
            Contractem artistes, produïm espectacles i lloguem equips de so i
            il·luminació perquè cada casament, festa major o esdeveniment
            d’empresa sigui inoblidable.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contacte" className="w-full sm:w-auto">
              Demana pressupost gratuït
              <IconArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/artistes" variant="ghost" className="w-full sm:w-auto">
              Veure artistes
            </Button>
          </motion.div>

          <motion.dl
            {...rise(0.32)}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6"
          >
            {[
              ['500+', 'esdeveniments'],
              ['40+', 'artistes'],
              ['100%', 'Catalunya'],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="font-display text-2xl font-extrabold text-platinum">{n}</dt>
                <dd className="text-xs uppercase tracking-wide text-text-gray">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right — artists */}
        {hasDeck && (
          <>
            {/* Desktop: clean two-column composition (tall + stacked) */}
            <motion.div
              {...(reduce ? {} : { initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.8, delay: 0.2, ease } })}
              className="relative hidden h-[560px] grid-cols-2 grid-rows-2 gap-4 lg:grid"
            >
              {deck[0] && (
                <ArtistTile a={deck[0]} i={0} float={float} className="row-span-2 h-full w-full" />
              )}
              {deck[1] && (
                <ArtistTile a={deck[1]} i={1} float={float} className="h-full w-full" />
              )}
              {deck[2] && (
                <ArtistTile a={deck[2]} i={2} float={float} className="h-full w-full" />
              )}
            </motion.div>

            {/* Mobile/tablet: swipeable carousel */}
            <div className="lg:hidden">
              <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {deck.map((a, i) => (
                  <div key={a.slug} className="aspect-[3/4] w-[72%] shrink-0 snap-start sm:w-[48%]">
                    <ArtistTile a={a} i={i} float={false} className="h-full w-full" />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
