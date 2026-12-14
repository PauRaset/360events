import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'gold' | 'outline' | 'outline-light';

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-all duration-300';

const variants: Record<Variant, string> = {
  primary:
    'bg-graphite text-ivory hover:bg-graphite/90 shadow-veil-soft',
  gold: 'bg-champagne-wash text-graphite hover:brightness-[1.04] shadow-veil-soft',
  outline:
    'border border-champagne/60 text-graphite hover:bg-champagne/10 hover:border-champagne',
  'outline-light':
    'border border-ivory/50 text-ivory hover:bg-ivory/10 hover:border-ivory',
};

export function WeddingButton({
  href,
  children,
  variant = 'primary',
  className,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
} & React.ComponentProps<typeof Link>) {
  const external = href.startsWith('http');
  const cls = cn(base, variants[variant], className);
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
