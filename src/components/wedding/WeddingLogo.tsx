import Link from 'next/link';
import { cn } from '@/lib/utils';

/**
 * Logotip provisional de 360 Wedding · lockup tipogràfic elegant (serif +
 * or champany). Pensat per substituir-se per la marca definitiva quan
 * estigui llesta, mantenint la mateixa ubicació.
 */
export function WeddingLogo({
  className,
  tone = 'dark',
  href = '/',
}: {
  className?: string;
  tone?: 'dark' | 'light';
  href?: string;
}) {
  const main = tone === 'light' ? 'text-ivory' : 'text-graphite';
  return (
    <Link
      href={href}
      aria-label="360 Wedding · inici"
      className={cn('group inline-flex flex-col items-center leading-none', className)}
    >
      <span className={cn('font-serif text-[1.9rem] font-semibold tracking-[0.02em]', main)}>
        360
      </span>
      <span className="mt-1 flex items-center gap-2">
        <span className="h-px w-5 bg-champagne/70" />
        <span className="text-[0.62rem] font-semibold uppercase tracking-[0.38em] text-champagne-deep">
          Wedding
        </span>
        <span className="h-px w-5 bg-champagne/70" />
      </span>
    </Link>
  );
}
