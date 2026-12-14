'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { WeddingLogo } from './WeddingLogo';
import { WeddingButton } from './WeddingButton';
import { IconMenu, IconClose, IconPhone } from '@/components/ui/Icons';
import { cn } from '@/lib/utils';

const links = [
  { label: 'Inici', href: '/' },
  { label: 'Artistes', href: '/artistes' },
  { label: 'Serveis', href: '/serveis' },
  { label: 'Galeria', href: '/galeria' },
  { label: 'Contacte', href: '/contacte' },
];

export function WeddingNavbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) => {
    const p = pathname.replace(/^\/wedding/, '') || '/';
    return href === '/' ? p === '/' : p.startsWith(href);
  };

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          open
            ? 'bg-transparent'
            : scrolled
              ? 'border-b border-linen/70 bg-ivory/85 backdrop-blur-xl'
              : 'border-b border-transparent bg-ivory/40 backdrop-blur-sm',
        )}
      >
        <nav className="container-page flex h-[76px] items-center justify-between md:h-24">
          <WeddingLogo />

          <ul className="hidden items-center gap-9 lg:flex">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={cn(
                    'relative text-[0.72rem] font-semibold uppercase tracking-[0.2em] transition-colors',
                    isActive(l.href)
                      ? 'text-champagne-deep'
                      : 'text-graphite-soft hover:text-graphite',
                  )}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <span className="absolute -bottom-2 left-1/2 h-px w-5 -translate-x-1/2 bg-champagne" />
                  )}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-5 lg:flex">
            <WeddingButton href="/pressupost" variant="outline" className="px-6 py-3">
              Demana pressupost
            </WeddingButton>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Tancar menú' : 'Obrir menú'}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-linen bg-ivory/70 text-graphite lg:hidden"
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </nav>
      </header>

      {/* Menú mòbil elegant */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ivory" />
          <div className="absolute inset-0 bg-ivory-veil" />
          <div className="relative flex h-[100svh] flex-col px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-28">
            <ul className="flex flex-1 flex-col justify-center gap-6">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="font-serif text-4xl font-medium text-graphite"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="space-y-5 border-t border-linen pt-6">
              <WeddingButton href="/pressupost" variant="gold" className="w-full">
                Demana pressupost
              </WeddingButton>
              <a
                href="tel:+34687755444"
                className="flex items-center gap-2 text-sm font-medium text-graphite-soft"
              >
                <IconPhone className="h-4 w-4 text-champagne-deep" />
                687 755 444
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
