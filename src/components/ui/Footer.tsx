import Link from 'next/link';
import { Logo } from './Logo';
import { Equalizer } from './Equalizer';
import {
  IconInstagram,
  IconFacebook,
  IconTikTok,
  IconYouTube,
} from './Icons';
import { site, footerServices, footerCompany } from '@/lib/site';

const socials = [
  { label: 'Instagram', href: site.social.instagram, Icon: IconInstagram },
  { label: 'Facebook', href: site.social.facebook, Icon: IconFacebook },
  { label: 'TikTok', href: site.social.tiktok, Icon: IconTikTok },
  { label: 'YouTube', href: site.social.youtube, Icon: IconYouTube },
];

export function Footer() {
  return (
    <footer className="section-dark relative overflow-hidden">
      <div className="container-page relative pt-16">
        {/* Tancament expressiu */}
        <div className="flex flex-col gap-6 border-b border-white/10 pb-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="flex items-center gap-3 text-sky">
              <Equalizer bars={5} className="h-5" />
              <span className="font-accent text-2xl text-coral-soft">fem que soni</span>
            </span>
            <p className="mt-3 max-w-md font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-[1.02] text-white">
              Posem música, llum i energia al teu esdeveniment.
            </p>
          </div>
          <Link
            href="/contacte"
            className="btn-warm h-14 px-7 text-[1rem]"
          >
            Comencem?
          </Link>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
          <div>
            <Logo size={56} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cloud-soft">
              Contractació d’artistes, producció d’esdeveniments i lloguer d’equips
              de so i il·luminació arreu de {site.area}. Viu una experiència 360°.
            </p>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cloud-soft transition-all hover:-translate-y-0.5 hover:border-coral/60 hover:text-white hover:shadow-glow-coral"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Serveis">
            <h3 className="font-display text-[1rem] font-bold text-white">Serveis</h3>
            <ul className="mt-5 space-y-3">
              {footerServices.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-cloud-soft transition-colors hover:text-white"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Empresa">
            <h3 className="font-display text-[1rem] font-bold text-white">Empresa</h3>
            <ul className="mt-5 space-y-3">
              {footerCompany.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-sm text-cloud-soft transition-colors hover:text-white"
                  >
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-display text-[1rem] font-bold text-white">Contacte</h3>
            <ul className="mt-5 space-y-3 text-sm text-cloud-soft">
              <li>
                <a href={site.contact.phoneHref} className="transition-colors hover:text-white">
                  {site.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`} className="transition-colors hover:text-white">
                  {site.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {site.social.instagramHandle}
                </a>
              </li>
              <li>{site.area}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-cloud-soft/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {site.legalName}. Tots els drets reservats.
          </p>
          <p>Espectacle · Música · Llums · Experiència 360°</p>
        </div>
      </div>
    </footer>
  );
}
