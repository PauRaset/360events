import type { ReactNode } from 'react';
import Link from 'next/link';
import { IconArrowRight } from '@/components/ui/Icons';
import { Equalizer } from '@/components/ui/Equalizer';
import { cn } from '@/lib/utils';

/**
 * Capçalera de secció: etiqueta amb marca d'equalitzador, títol gran i,
 * opcionalment, un enllaç d'acció. S'adapta a fons clar o fosc.
 */
export function SectionHeader({
  kicker,
  title,
  lead,
  action,
  align = 'left',
  tone = 'light',
  className,
}: {
  kicker?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: { href: string; label: string };
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const dark = tone === 'dark';
  return (
    <div
      className={cn(
        'flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'sm:flex-col sm:items-center sm:text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {kicker ? (
          <span
            className={cn(
              'inline-flex items-center gap-2.5 text-sm font-semibold',
              dark ? 'text-sky' : 'text-blue',
              align === 'center' && 'justify-center',
            )}
          >
            <Equalizer bars={4} className="h-4" />
            {kicker}
          </span>
        ) : null}
        <h2
          className={cn(
            'mt-4 font-display text-[clamp(2rem,5vw,3.4rem)] font-extrabold leading-[1.0]',
            dark ? 'text-white' : 'text-ink',
          )}
        >
          {title}
        </h2>
        {lead ? (
          <p
            className={cn(
              'mt-5 max-w-xl text-[1rem] leading-relaxed sm:text-lg',
              dark ? 'text-cloud-soft' : 'text-ink-soft',
            )}
          >
            {lead}
          </p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className={cn(
            'group inline-flex shrink-0 items-center gap-2 self-start rounded-full border px-5 py-3 text-sm font-semibold transition-colors sm:self-end',
            dark
              ? 'border-white/15 bg-white/5 text-white hover:border-sky/60 hover:bg-white/10'
              : 'border-ink/12 bg-white text-ink shadow-lift-soft hover:border-blue hover:text-blue',
          )}
        >
          {action.label}
          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
