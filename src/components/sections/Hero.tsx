'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { GradientImage } from '@/components/ui/GradientImage';
import { Equalizer } from '@/components/ui/Equalizer';
import { Arc } from '@/components/ui/Arc';
import { IconArrowRight } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

export type HeroArtista = {
  slug: string;
  nom: string;
  categoria: string;
  foto: string | null;
};

const PALETTE = [
  { from: '#002B7F', to: '#00B4FF' },
  { from: '#0049C4', to: '#1E86F0' },
  { from: '#0B1D3D', to: '#0062D6' },
];

function Orb({
  a,
  i,
  float,
  className = '',
  sizeClass,
}: {
  a: HeroArtista;
  i: number;
  float: boolean;
  className?: string;
  sizeClass: string;
}) {
  const pal = PALETTE[i % PALETTE.length];
  return (
    <motion.div
      className={cn('group', className)}
      animate={float ? { y: [0, i % 2 === 0 ? -12 : -7, 0] } : undefined}
      transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.6 }}
    >
      <Link href={`/artistes/${a.slug}`} className="relative block">
        <div className={cn('chrome-ring rounded-full p-[4px] shadow-lift', sizeClass)}>
          <div className="photo photo-brand h-full w-full overflow-hidden rounded-full ring-1 ring-white/50">
            <GradientImage
              alt={`Foto de ${a.nom}`}
              src={a.foto ?? undefined}
              from={pal.from}
              to={pal.to}
              sizes="(max-width: 1024px) 60vw, 26vw"
              className="transition-transform duration-[1100ms] group-hover:scale-110"
            />
          </div>
        </div>
        <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-ink shadow-lift-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-coral" />
          {a.nom}
        </span>
      </Link>
    </motion.div>
  );
}

export function Hero({ artistes }: { artistes: HeroArtista[] }) {
  const reduce = useReducedMotion() ?? false;
  const float = !reduce;
  const deck = artistes.slice(0, 3);
  const hasDeck = deck.length >= 1;

  const ease = [0.21, 0.6, 0.35, 1] as const;
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease },
        };

  return (
    <section className="relative overflow-hidden bg-cloud">
      {/* Llum d'escenari suau */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-30%] h-[70%] w-[120%] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,98,214,0.12),transparent_62%)]" />
        <div className="absolute right-[-15%] top-[6%] h-[55%] w-[55%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.08),transparent_60%)]" />
      </div>

      <div className="container-page relative flex flex-col gap-10 pb-16 pt-28 lg:grid lg:min-h-[94svh] lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-8 lg:pb-24 lg:pt-32">
        {/* Missatge */}
        <div className="w-full min-w-0 max-w-xl">
          <motion.span
            {...rise(0)}
            className="inline-flex items-center gap-2.5 rounded-full border border-ink/[0.08] bg-white px-4 py-2 text-sm font-semibold text-blue shadow-lift-soft"
          >
            <Equalizer bars={4} className="h-4" />
            En directe arreu de Catalunya
          </motion.span>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 font-display text-[clamp(2.9rem,7vw,5.2rem)] font-extrabold leading-[0.95] tracking-[-0.03em] text-ink"
          >
            Que no pari
            <br />
            <span className="relative inline-block">
              <span className="text-blue-wash">la música.</span>
              <span
                className="absolute hidden -rotate-6 select-none font-accent text-[2.6rem] leading-none text-coral sm:block"
                style={{ right: '-3.4rem', top: '0.1em' }}
              >
                360°
              </span>
            </span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-lg text-[1rem] leading-relaxed text-ink-soft sm:text-lg"
          >
            Contractem artistes, produïm espectacles i lloguem so i il·luminació
            perquè cada casament, festa major o esdeveniment d’empresa sigui
            d’aquells que no s’obliden.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contacte" className="w-full sm:w-auto">
              Demana pressupost
              <IconArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/artistes" variant="outline" className="w-full sm:w-auto">
              Descobreix els artistes
            </Button>
          </motion.div>

          <motion.dl
            {...rise(0.32)}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4 border-t border-ink/10 pt-6"
          >
            {[
              ['500+', 'esdeveniments'],
              ['40+', 'artistes'],
              ['100%', 'Catalunya'],
            ].map(([n, l], idx) => (
              <div key={l} className="flex items-center gap-7">
                <div>
                  <dt className="font-display text-2xl font-extrabold text-ink">{n}</dt>
                  <dd className="text-sm text-ink-soft">{l}</dd>
                </div>
                {idx < 2 && <span className="h-9 w-px bg-ink/10" />}
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Constel·lació d'artistes */}
        {hasDeck && (
          <>
            {/* Escriptori */}
            <motion.div
              {...(reduce
                ? {}
                : {
                    initial: { opacity: 0, scale: 0.94 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.9, delay: 0.2, ease },
                  })}
              className="relative hidden h-[560px] lg:block"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[118%] w-[118%] -translate-x-1/2 -translate-y-1/2"
              >
                <Arc className="h-full w-full opacity-70" spin={!reduce} dash="420 150" width={1.5} />
              </div>
              <div
                aria-hidden
                className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2"
              >
                <Arc className="h-full w-full opacity-40" stroke="url(#arc-warm)" dash="120 320" width={2} />
              </div>
              {deck[0] && (
                <Orb
                  a={deck[0]}
                  i={0}
                  float={float}
                  sizeClass="h-72 w-72"
                  className="absolute right-6 top-6"
                />
              )}
              {deck[1] && (
                <Orb
                  a={deck[1]}
                  i={1}
                  float={float}
                  sizeClass="h-48 w-48"
                  className="absolute bottom-4 left-0"
                />
              )}
              {deck[2] && (
                <Orb
                  a={deck[2]}
                  i={2}
                  float={float}
                  sizeClass="h-40 w-40"
                  className="absolute bottom-20 right-2"
                />
              )}
              <span className="absolute left-16 top-10 flex h-14 w-14 items-center justify-center rounded-full bg-blue text-white shadow-glow">
                <Equalizer bars={4} className="h-5" barClassName="bg-white" />
              </span>
            </motion.div>

            {/* Mòbil/tauleta: fila circular lliscant */}
            <div className="lg:hidden">
              <div className="-mx-5 flex snap-x snap-mandatory items-end gap-6 overflow-x-auto px-5 pb-9 pt-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {deck.map((a, i) => (
                  <div key={a.slug} className="shrink-0 snap-center pb-4">
                    <Orb
                      a={a}
                      i={i}
                      float={false}
                      sizeClass={i === 0 ? 'h-52 w-52' : 'h-40 w-40'}
                    />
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
