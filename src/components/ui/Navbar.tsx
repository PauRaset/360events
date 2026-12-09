'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';
import { Button } from './Button';
import {
  IconMenu,
  IconClose,
  IconPhone,
  IconWhatsApp,
  IconInstagram,
} from './Icons';
import { navLinks, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Tanca el menú en canviar de pàgina
  useEffect(() => setOpen(false), [pathname]);

  // Bloqueja l'scroll quan el menú mòbil és obert
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href: string) =>
    href !== '/' && pathname.startsWith(href.split('#')[0]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-white/10 bg-base/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <nav className="container-page flex h-16 items-center justify-between md:h-20">
        <Logo />

        {/* Enllaços escriptori */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'relative text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-platinum'
                    : 'text-silver hover:text-platinum',
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-gradient-to-r from-electric to-magenta" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTAs escriptori */}
        <div className="hidden items-center gap-3 md:flex">
          <Button href="/contacte" variant="ghost" className="px-4 py-2.5">
            <IconPhone className="h-4 w-4" />
            Vols que et truquem?
          </Button>
          <Button href="/contacte" className="px-5 py-2.5">
            Pressupost
          </Button>
        </div>

        {/* Botó hamburguesa */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Tancar menú' : 'Obrir menú'}
          aria-expanded={open}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-platinum backdrop-blur md:hidden"
        >
          {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Menú mòbil a pantalla completa */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-base/95 backdrop-blur-2xl" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(60% 40% at 80% 0%, rgba(177,75,255,0.18), transparent 60%), radial-gradient(60% 40% at 10% 10%, rgba(30,123,255,0.18), transparent 60%)',
              }}
            />
            <div className="relative flex h-[100svh] flex-col px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24">
              <ul className="flex flex-1 flex-col justify-center gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={reduce ? {} : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.4, ease: [0.21, 0.6, 0.35, 1] }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-2.5 font-display text-[clamp(2rem,9vw,2.75rem)] font-extrabold leading-none text-platinum"
                    >
                      <span className="text-sm font-semibold text-electric-bright/70">
                        0{i + 1}
                      </span>
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="space-y-4">
                <Button href="/contacte" onClick={() => setOpen(false)} className="w-full py-4 text-base">
                  Demana pressupost gratuït
                </Button>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={site.contact.phoneHref}
                    className="flex items-center gap-2 text-sm font-medium text-silver"
                  >
                    <IconPhone className="h-4 w-4 text-electric-bright" />
                    {site.contact.phone}
                  </a>
                  <div className="flex gap-2">
                    <a
                      href={site.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-platinum"
                    >
                      <IconWhatsApp className="h-5 w-5" />
                    </a>
                    <a
                      href={site.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-platinum"
                    >
                      <IconInstagram className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
