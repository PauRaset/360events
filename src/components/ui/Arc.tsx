import { cn } from '@/lib/utils';

/**
 * Arc "360°" — traç circular que evoca el swoosh del logotip.
 * Device gràfic reutilitzable (decoratiu). Es pot girar lentament.
 */
export function Arc({
  className,
  stroke = 'url(#arc-blue)',
  spin = false,
  width = 2.5,
  dash,
}: {
  className?: string;
  stroke?: string;
  spin?: boolean;
  width?: number;
  dash?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn(spin && 'animate-spin-slow', className)}
    >
      <defs>
        <linearGradient id="arc-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#002B7F" />
          <stop offset="55%" stopColor="#0062D6" />
          <stop offset="100%" stopColor="#00B4FF" />
        </linearGradient>
        <linearGradient id="arc-warm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FF6B35" />
          <stop offset="100%" stopColor="#FFC24B" />
        </linearGradient>
      </defs>
      <circle
        cx="60"
        cy="60"
        r="54"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        strokeDasharray={dash ?? '250 90'}
      />
    </svg>
  );
}
