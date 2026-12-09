import type { ReactNode } from 'react';
import Link from 'next/link';
import { IconArrowRight } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

/**
 * Capçalera de secció editorial: etiqueta fina amb filet, títol gran a
 * l'esquerra i, opcionalment, un enllaç d'acció alineat a la dreta.
 */
export function SectionHeader({
  kicker,
  title,
  lead,
  action,
  align = 'left',
  className,
}: {
  kicker?: string;
  title: ReactNode;
  lead?: ReactNode;
  action?: { href: string; label: string };
  align?: 'left' | 'center';
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'sm:flex-col sm:items-center sm:text-center',
        className,
      )}
    >
      <div className={cn('max-w-2xl', align === 'center' && 'mx-auto')}>
        {kicker ? <span className="kicker">{kicker}</span> : null}
        <h2 className="mt-4 font-display text-[clamp(1.9rem,5vw,3.25rem)] font-extrabold leading-[1.02] text-platinum">
          {title}
        </h2>
        {lead ? (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-gray sm:text-lg">
            {lead}
          </p>
        ) : null}
      </div>
      {action ? (
        <Link
          href={action.href}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/12 bg-white/5 px-5 py-2.5 text-sm font-semibold text-platinum transition-colors hover:border-electric/60 hover:bg-white/10 sm:self-end"
        >
          {action.label}
          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      ) : null}
    </div>
  );
}
