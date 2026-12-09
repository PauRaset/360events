import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { GradientImage } from '@/components/ui/GradientImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { IconHeart, IconBriefcase, IconConfetti, IconArrowRight } from '@/components/ui/Icons';

const types = [
  {
    Icon: IconHeart,
    title: 'Casaments',
    text: 'Música i producció per a un dia únic, de la cerimònia a la festa.',
    href: '/casaments',
    from: '#0A2A66',
    to: '#1E7BFF',
  },
  {
    Icon: IconBriefcase,
    title: 'Esdeveniments d’empresa',
    text: 'Sopars, presentacions i festes corporatives amb un acabat professional.',
    href: '/esdeveniments-empresa',
    from: '#1a1040',
    to: '#B14BFF',
  },
  {
    Icon: IconConfetti,
    title: 'Festes majors',
    text: 'Espectacle i potència per omplir places i envelats arreu de Catalunya.',
    href: '/festes-majors',
    from: '#06283D',
    to: '#3D93FF',
  },
];

export function TipusEsdeveniment() {
  return (
    <section id="esdeveniments" className="relative py-20 sm:py-28">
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
                className="group relative block h-[22rem] overflow-hidden rounded-[22px] border border-white/10 sm:h-[26rem]"
              >
                <GradientImage
                  alt={t.title}
                  from={t.from}
                  to={t.to}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-electric/15 via-transparent to-magenta/15 mix-blend-soft-light" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-base/45 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-platinum backdrop-blur">
                    <t.Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                    {t.title}
                  </h3>
                  <p className="mt-2 max-w-[22rem] text-sm text-silver">{t.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-bright">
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
