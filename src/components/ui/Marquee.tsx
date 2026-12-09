'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

/**
 * Banda cinètica que llisca horitzontalment en bucle continu.
 * Duplica el contingut per a un bucle sense salts. Amb prefers-reduced-motion
 * l'animació queda aturada (la banda es mostra estàtica).
 */
export function Marquee({
  children,
  className,
  durationSec = 40,
  reverse = false,
}: {
  children: ReactNode;
  className?: string;
  durationSec?: number;
  reverse?: boolean;
}) {
  return (
    <div className={cn('marquee-mask overflow-hidden', className)}>
      <div
        className="flex w-max animate-marquee"
        style={{
          animationDuration: `${durationSec}s`,
          animationDirection: reverse ? 'reverse' : 'normal',
        }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
