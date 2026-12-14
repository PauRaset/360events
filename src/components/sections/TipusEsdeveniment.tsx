import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { GradientImage } from '@/components/ui/GradientImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { IconHeart, IconBriefcase, IconConfetti, IconArrowRight } from '@/components/ui/Icons';
import { site } from '@/lib/site';

const types = [
  {
    Icon: IconHeart,
    title: 'Casaments',
    text: 'Música i producció per a un dia únic, de la cerimònia a la festa.',
    href: site.weddingUrl,
    from: '#002B7F',
    to: '#00B4FF',
  },
  {
    Icon: IconBriefcase,
    title: 'Esdeveniments d’empresa',
    text: 'Sopars, presentacions i festes corporatives amb un acabat professional.',
    href: '/esdeveniments-empresa',
    from: '#9A3412',
    to: '#FF8A3D',
  },
  {
    Icon: IconConfetti,
    title: 'Festes majors',
    text: 'Espectacle i potència per omplir places i envelats arreu de Catalunya.',
    href: '/festes-majors',
    from: '#0049C4',
    to: '#1E86F0',
  },
];

export function TipusEsdeveniment() {
  return (
    <section id="esdeveniments" className="section">
      <div className="container-page">
        <SectionHeader
          kicker="Per a cada ocasió"
          title="Cada celebració, la seva experiència"
          lead="Adaptem artistes, so i llums al to de cada esdeveniment."
        />

        <div className="mt-10 grid gap-4 sm:gap-6 md:grid-cols-3">
          {types.map((t, i) => (
            <Reveal key={t.title} delay={i * 0.08}>
              <Link
                href={t.href}
                className="group relative block h-[22rem] overflow-hidden rounded-[24px] shadow-lift-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift sm:h-[27rem]"
              >
                <div className="photo photo-scrim absolute inset-0">
                  <GradientImage
                    alt={t.title}
                    from={t.from}
                    to={t.to}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="transition-transform duration-[1000ms] ease-out group-hover:scale-[1.08]"
                  />
                </div>
                <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white backdrop-blur">
                    <t.Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-white sm:text-2xl">
                    {t.title}
                  </h3>
                  <p className="mt-2 max-w-[22rem] text-sm text-white/85">{t.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    Saber-ne més
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
