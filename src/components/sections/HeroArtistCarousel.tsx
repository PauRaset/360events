'use client';

import { useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { GradientImage } from '@/components/ui/GradientImage';
import type { HeroArtista } from './Hero';

const PALETTE = [
  { from: '#002B7F', to: '#00B4FF' },
  { from: '#0049C4', to: '#1E86F0' },
  { from: '#0B1D3D', to: '#0062D6' },
];

/**
 * Carrusel d'artistes per a mòbil: l'artista centrat creix lleugerament i
 * els laterals s'empetiteixen de manera progressiva en lliscar amb el dit.
 * L'escalat és només visual (transform), així que no provoca desbordaments
 * ni salts de maquetació. Només mòbil/tauleta; l'escriptori no es toca.
 */
export function HeroArtistCarousel({ artistes }: { artistes: HeroArtista[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const innerRefs = useRef<Array<HTMLDivElement | null>>([]);
  const rafRef = useRef<number | null>(null);

  const update = useCallback(() => {
    const sc = scrollerRef.current;
    if (!sc) return;
    const center = sc.scrollLeft + sc.clientWidth / 2;
    const range = Math.max(sc.clientWidth * 0.46, 1);
    innerRefs.current.forEach((el) => {
      if (!el) return;
      const item = el.parentElement;
      if (!item) return;
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const t = Math.min(Math.abs(center - itemCenter) / range, 1);
      const eased = t * t * (3 - 2 * t); // smoothstep, transició suau
      const scale = 1.06 - 0.24 * eased; // centre 1.06 → laterals 0.82
      const opacity = 1 - 0.45 * eased; // centre 1 → laterals 0.55
      el.style.transform = `scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(Math.round((1 - t) * 10));
    });
  }, []);

  const onScroll = useCallback(() => {
    if (rafRef.current != null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      update();
    });
  }, [update]);

  useEffect(() => {
    update();
    const sc = scrollerRef.current;
    if (!sc) return;
    const ro = new ResizeObserver(() => update());
    ro.observe(sc);
    // Recalcula quan les imatges acaben de carregar (pot canviar mides).
    const imgs = Array.from(sc.querySelectorAll('img'));
    imgs.forEach((img) => {
      if (!img.complete) img.addEventListener('load', update, { once: true });
    });
    return () => {
      ro.disconnect();
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
  }, [update]);

  return (
    <div className="-mx-5 lg:hidden">
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        className="flex snap-x snap-mandatory items-center gap-4 overflow-x-auto pb-12 pt-6 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          paddingLeft: 'max(1.25rem, calc(50% - 5rem))',
          paddingRight: 'max(1.25rem, calc(50% - 5rem))',
        }}
      >
        {artistes.map((a, i) => {
          const pal = PALETTE[i % PALETTE.length];
          return (
            <div key={a.slug} className="shrink-0 snap-center">
              <div
                ref={(el) => {
                  innerRefs.current[i] = el;
                }}
                className="relative will-change-transform"
                style={{ transformOrigin: 'center center' }}
              >
                <Link href={`/artistes/${a.slug}`} className="relative block">
                  <div className="chrome-ring h-40 w-40 rounded-full p-[4px] shadow-lift">
                    <div className="photo photo-brand h-full w-full overflow-hidden rounded-full ring-1 ring-white/50">
                      <GradientImage
                        alt={`Foto de ${a.nom}`}
                        src={a.foto ?? undefined}
                        from={pal.from}
                        to={pal.to}
                        sizes="60vw"
                      />
                    </div>
                  </div>
                  <span className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-ink shadow-lift-soft">
                    <span className="h-1.5 w-1.5 rounded-full bg-coral" />
                    {a.nom}
                  </span>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
