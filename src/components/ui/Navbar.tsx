'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Logo } from './Logo';
import { Button } from './Button';
import { Equalizer } from './Equalizer';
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

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('nav-open', open);
    return () => {
      document.body.style.overflow = '';
      document.body.classList.remove('nav-open');
    };
  }, [open]);

  const isActive = (href: string) =>
    href !== '/' && pathname.startsWith(href.split('#')[0].split('?')[0]) &&
    href.split('#')[0] !== '/';

  return (
    <>
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        open
          ? 'border-b border-transparent bg-transparent'
          : scrolled
            ? 'border-b border-ink/[0.06] bg-cloud/90 shadow-[0_8px_30px_-18px_rgba(7,20,46,0.5)] backdrop-blur-xl'
            : 'border-b border-transparent bg-cloud/55 backdrop-blur-md',
      )}
    >
      <nav className="container-page flex h-[72px] items-center justify-between md:h-20">
        <Logo size={46} />

        {/* Enllaços escriptori */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  'relative py-1 text-[0.95rem] font-medium transition-colors',
                  isActive(link.href)
                    ? 'text-blue'
                    : 'text-ink-soft hover:text-ink',
                )}
              >
                {link.label}
                {isActive(link.href) && (
                  <span className="absolute -bottom-0.5 left-0 h-[3px] w-full rounded-full bg-blue-wash" />
                )}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTAs escriptori */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={site.contact.phoneHref}
            className="hidden items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-blue lg:inline-flex"
          >
            <IconPhone className="h-4 w-4" />
            {site.contact.phone}
          </a>
          <Button href="/contacte" className="h-11 px-5">
            Demana pressupost
          </Button>
        </div>

        {/* Botó hamburguesa */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Tancar menú' : 'Obrir menú'}
          aria-expanded={open}
          className={cn(
            'relative z-50 flex h-11 w-11 items-center justify-center rounded-full border transition-colors md:hidden',
            open
              ? 'border-white/20 bg-white/10 text-white'
              : 'border-ink/10 bg-white text-ink shadow-lift-soft',
          )}
        >
          {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
        </button>
      </nav>
      </header>

      {/* Menú mòbil — moment "escenari" fosc */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 top-0 z-40 md:hidden"
          >
            <div className="absolute inset-0 bg-ink" />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(70% 45% at 85% 0%, rgba(0,180,255,0.22), transparent 60%), radial-gradient(70% 45% at 5% 12%, rgba(0,98,214,0.3), transparent 60%)',
              }}
            />
            <div className="relative flex h-[100svh] flex-col px-6 pb-[max(2rem,env(safe-area-inset-bottom))] pt-24">
              <ul className="flex flex-1 flex-col justify-center gap-1">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={reduce ? {} : { opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.05 + i * 0.05,
                      duration: 0.4,
                      ease: [0.21, 0.6, 0.35, 1],
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center gap-4 py-2.5 font-display text-[clamp(2rem,9vw,2.75rem)] font-extrabold leading-none text-white"
                    >
                      <Equalizer
                        bars={4}
                        className="h-7 text-sky opacity-70 transition-opacity group-hover:opacity-100"
                      />
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="space-y-4">
                <Button
                  href="/contacte"
                  onClick={() => setOpen(false)}
                  className="w-full py-4 text-[1rem]"
                >
                  Demana pressupost gratuït
                </Button>
                <div className="flex items-center justify-between gap-3">
                  <a
                    href={site.contact.phoneHref}
                    className="flex items-center gap-2 text-sm font-semibold text-cloud-soft"
                  >
                    <IconPhone className="h-4 w-4 text-sky" />
                    {site.contact.phone}
                  </a>
                  <div className="flex gap-2">
                    <a
                      href={site.contact.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white"
                    >
                      <IconWhatsApp className="h-5 w-5" />
                    </a>
                    <a
                      href={site.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/5 text-white"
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
    </>
  );
}
