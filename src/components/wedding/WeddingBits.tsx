import type { ReactNode } from 'react';
import { Reveal } from '@/components/ui/Reveal';

/** Petit epígraf amb filet d'or, reutilitzat a tot 360wedding. */
export function WeddingKicker({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-champagne-deep">
      <span className="h-px w-8 bg-champagne/60" />
      {children}
    </span>
  );
}

/** Capçalera elegant per a les pàgines internes. */
export function WeddingPageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0 bg-ivory-veil" />
      <div className="container-page relative pb-14 pt-36 text-center sm:pb-16 sm:pt-44">
        <Reveal>
          <div className="flex justify-center">
            <WeddingKicker>{eyebrow}</WeddingKicker>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="mx-auto mt-7 max-w-4xl font-serif text-[clamp(2.6rem,6vw,4.6rem)] font-medium leading-[1.02] tracking-[-0.01em] text-graphite">
            {title}
          </h1>
        </Reveal>
        {subtitle && (
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-[1.02rem] leading-relaxed text-graphite-soft">
              {subtitle}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
