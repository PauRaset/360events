import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Arc } from '@/components/ui/Arc';
import { IconMic, IconSpeaker, IconSparkles, IconArrowRight } from '@/components/ui/Icons';

const services = [
  {
    Icon: IconMic,
    title: 'Contractació artística',
    text: 'DJs, grups, solistes i espectacles seleccionats un a un per a cada moment de la festa.',
    href: '/artistes',
    chips: ['DJs', 'Música en directe', 'Tributs', 'Animació'],
    accent: 'blue',
  },
  {
    Icon: IconSpeaker,
    title: 'Lloguer d’equips',
    text: 'So i il·luminació professional, muntatge inclòs, per a esdeveniments petits i mitjans.',
    href: '/lloguer-equips',
    chips: ['So', 'Il·luminació', 'Escenaris', 'DJ booth'],
    accent: 'warm',
  },
  {
    Icon: IconSparkles,
    title: 'Producció integral',
    text: 'Coordinació tècnica i creativa de principi a fi perquè tot surti rodó.',
    href: '/contacte',
    chips: ['Tècnics', 'Muntatge', 'Coordinació', 'Logística'],
    accent: 'blue',
  },
];

export function Serveis() {
  return (
    <section id="serveis" className="section section-dark">
      <div className="container-page">
        <SectionHeader
          tone="dark"
          kicker="Què fem"
          title="Un sol equip per a tot l’esdeveniment"
          lead="La part artística, la tècnica i la producció. Tria per on vols començar."
        />

        <div className="mt-12 border-t border-white/10">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.06}>
              <Link
                href={s.href}
                className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-white/10 py-7 transition-colors hover:bg-white/[0.03] sm:gap-8 sm:py-9"
              >
                {/* Medalló amb arc */}
                <span className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full sm:h-20 sm:w-20">
                  <Arc
                    className="absolute inset-0 h-full w-full opacity-80"
                    stroke={s.accent === 'warm' ? 'url(#arc-warm)' : 'url(#arc-blue)'}
                    dash="230 110"
                    width={2}
                  />
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-full text-white sm:h-14 sm:w-14 ${
                      s.accent === 'warm' ? 'bg-warm-wash' : 'bg-blue-wash'
                    }`}
                  >
                    <s.Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                  </span>
                </span>

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-extrabold text-white sm:text-[1.8rem]">
                    {s.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-cloud-soft sm:text-base">
                    {s.text}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cloud-soft"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                </div>

                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 group-hover:border-sky group-hover:bg-sky group-hover:text-ink">
                  <IconArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
