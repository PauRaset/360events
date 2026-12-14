import Link from 'next/link';
import { WeddingLogo } from './WeddingLogo';
import { WeddingButton } from './WeddingButton';
import { IconInstagram } from '@/components/ui/Icons';

const cols = [
  {
    title: 'Explora',
    links: [
      { label: 'Artistes', href: '/artistes' },
      { label: 'Serveis', href: '/serveis' },
      { label: 'Galeria', href: '/galeria' },
    ],
  },
  {
    title: 'Contacte',
    links: [
      { label: 'Demana pressupost', href: '/pressupost' },
      { label: 'Parla amb nosaltres', href: '/contacte' },
    ],
  },
];

export function WeddingFooter() {
  return (
    <footer className="relative overflow-hidden bg-graphite text-ivory/80">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_50%_-20%,rgba(196,163,104,0.16),transparent_60%)]" />
      <div className="container-page relative py-16 sm:py-20">
        <div className="flex flex-col items-center gap-6 border-b border-ivory/10 pb-14 text-center">
          <p className="font-serif text-3xl font-medium leading-tight text-ivory sm:text-[2.6rem]">
            Fem que el vostre gran dia soni inoblidable.
          </p>
          <WeddingButton href="/pressupost" variant="gold">
            Comencem a imaginar-lo
          </WeddingButton>
        </div>

        <div className="grid gap-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <WeddingLogo tone="light" className="items-start" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
              Música, espectacle i producció per a casaments amb ànima. Una
              divisió de 360 Events, especialitzada en bodes arreu de Catalunya.
            </p>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h3 className="font-serif text-lg font-semibold text-ivory">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ivory/65 transition-colors hover:text-champagne-soft"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="font-serif text-lg font-semibold text-ivory">Seguiu-nos</h3>
            <div className="mt-4 flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-champagne hover:text-champagne-soft"
              >
                <IconInstagram className="h-5 w-5" />
              </a>
            </div>
            <a
              href="https://360events.cat"
              className="mt-6 inline-block text-xs uppercase tracking-[0.2em] text-ivory/50 transition-colors hover:text-champagne-soft"
            >
              ← 360events.cat
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/45 sm:flex-row">
          <p>© {new Date().getFullYear()} 360 Wedding · Tots els drets reservats.</p>
          <p className="uppercase tracking-[0.2em]">Bodes · Música · Catalunya</p>
        </div>
      </div>
    </footer>
  );
}
