import type { ReactNode } from 'react';

/**
 * Capçalera reutilitzable per a les pàgines internes.
 * Editorial, alineada a l'esquerra, amb llum d'escenari (blau + magenta).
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
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10%] top-[-30%] h-[60%] w-[55%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(30,123,255,0.2),transparent_60%)] blur-2xl" />
        <div className="absolute right-[-10%] top-[-20%] h-[55%] w-[45%] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(177,75,255,0.16),transparent_60%)] blur-3xl" />
        <div className="absolute inset-0 bg-grid-faint [background-size:64px_64px] opacity-25" />
      </div>
      <div
        className={`container-page relative pb-10 pt-32 sm:pt-40 ${
          centered ? 'text-center' : ''
        }`}
      >
        <span className={`kicker ${centered ? 'justify-center' : ''}`}>{eyebrow}</span>
        <h1
          className={`mt-5 font-display text-[clamp(2.4rem,7vw,5rem)] font-extrabold leading-[0.98] text-platinum ${
            centered ? 'mx-auto max-w-4xl' : 'max-w-4xl'
          }`}
        >
          {title}
        </h1>
        {subtitle ? (
          <p
            className={`mt-6 text-lg leading-relaxed text-text-gray ${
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
