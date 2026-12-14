import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { WeddingKicker } from '@/components/wedding/WeddingBits';
import { WeddingContacteForm } from '@/components/wedding/WeddingContacteForm';
import { site } from '@/lib/site';

export function generateMetadata(): Metadata {
  return {
    title: 'Contacte',
    description:
      'Parlem del vostre casament. Telèfon, correu, WhatsApp i Instagram per començar a imaginar el vostre gran dia.',
  };
}

const cards = [
  { label: 'Truqueu-nos', value: site.contact.phone, href: site.contact.phoneHref },
  { label: 'Escriviu-nos', value: site.contact.email, href: `mailto:${site.contact.email}` },
  { label: 'WhatsApp', value: 'Xat directe', href: site.contact.whatsapp },
  { label: 'Instagram', value: site.social.instagramHandle, href: site.social.instagram },
];

export default function WeddingContactePage() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0 bg-ivory-veil" />
      <div className="container-page relative pb-24 pt-36 sm:pt-44">
        <div className="max-w-2xl">
          <Reveal>
            <WeddingKicker>Contacte</WeddingKicker>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-7 font-serif text-[clamp(2.6rem,6vw,4.4rem)] font-medium leading-[1.02] text-graphite">
              Parlem del vostre{' '}
              <span className="italic text-champagne-deep">gran dia</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-graphite-soft">
              Expliqueu-nos com l’imagineu i us respondrem amb una proposta a
              mida, sense cap compromís.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          {/* Dades de contacte */}
          <div className="space-y-3">
            {cards.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.05}>
                <a
                  href={c.href}
                  target={c.href.startsWith('http') ? '_blank' : undefined}
                  rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between rounded-2xl border border-linen bg-ivory px-6 py-5 shadow-veil-soft transition-colors hover:border-champagne/40"
                >
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-graphite-mute">
                      {c.label}
                    </span>
                    <span className="mt-1 block font-serif text-lg text-graphite">
                      {c.value}
                    </span>
                  </span>
                  <span className="text-champagne-deep transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Formulari */}
          <Reveal delay={0.1}>
            <WeddingContacteForm defaultAssumpte="Casament" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
