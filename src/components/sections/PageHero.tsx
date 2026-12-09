import type { ReactNode } from 'react';
import { Equalizer } from '@/components/ui/Equalizer';
import { Arc } from '@/components/ui/Arc';

/**
 * Capçalera reutilitzable per a les pàgines internes. Clara, editorial,
 * amb llum d'escenari suau i el motiu d'arc 360°.
 */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
  align = 'left',
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
  align?: 'left' | 'center';
}) {
  const centered = align === 'center';
  return (
    <section className="relative overflow-hidden bg-cloud">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[-35%] h-[65%] w-[55%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(0,98,214,0.1),transparent_62%)]" />
        <div className="absolute right-[-8%] top-[-25%] h-[55%] w-[45%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,53,0.07),transparent_62%)]" />
      </div>
      <Arc
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-6 hidden h-80 w-80 opacity-30 lg:block"
        dash="300 160"
        width={1.5}
      />
      <div
        className={`container-page relative pb-10 pt-32 sm:pt-40 ${
          centered ? 'text-center' : ''
        }`}
      >
        <span
          className={`inline-flex items-center gap-2.5 text-sm font-semibold text-blue ${
            centered ? 'justify-center' : ''
          }`}
        >
          <Equalizer bars={4} className="h-4" />
          {eyebrow}
        </span>
        <h1
          className={`mt-5 font-display text-[clamp(2.5rem,7vw,5rem)] font-extrabold leading-[0.97] text-ink ${
            centered ? 'mx-auto max-w-4xl' : 'max-w-4xl'
          }`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            className={`mt-6 text-lg leading-relaxed text-ink-soft ${
              centered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
            }`}
          >
            {subtitle}
          </p>
        ) : null}
        {children ? (
          <div
            className={`mt-9 flex flex-col gap-3 sm:flex-row ${
              centered ? 'items-center justify-center' : ''
            }`}
          >
            {children}
          </div>
        ) : null}
      </div>
    </section>
  );
}
