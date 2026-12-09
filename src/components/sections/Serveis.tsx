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

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {services.map((s, i) => {
            const warm = s.accent === 'warm';
            return (
              <Reveal key={s.title} delay={i * 0.06}>
                <Link
                  href={s.href}
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 px-3 py-7 sm:gap-8 sm:px-5 sm:py-9"
                >
                  {/* Superfície de hover: targeta arrodonida, nítida, no tallada */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute inset-x-0 inset-y-2 rounded-2xl opacity-0 ring-1 ring-inset transition-all duration-300 ease-out group-hover:opacity-100 ${
                      warm
                        ? 'bg-gradient-to-r from-coral/[0.14] via-coral/[0.05] to-transparent ring-coral/25'
                        : 'bg-gradient-to-r from-blue/[0.16] via-blue/[0.06] to-transparent ring-sky/25'
                    }`}
                  />
                  {/* Barra d'accent que creix */}
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute left-0 top-1/2 h-0 w-[3px] -translate-y-1/2 rounded-full transition-all duration-300 ease-out group-hover:h-[58%] ${
                      warm ? 'bg-coral' : 'bg-sky'
                    }`}
                  />

                  {/* Medalló amb arc */}
                  <span className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full sm:h-20 sm:w-20">
                    <Arc
                      className="absolute inset-0 h-full w-full opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                      stroke={warm ? 'url(#arc-warm)' : 'url(#arc-blue)'}
                      dash="230 110"
                      width={2}
                    />
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-full text-white transition-transform duration-300 group-hover:scale-105 sm:h-14 sm:w-14 ${
                        warm ? 'bg-warm-wash' : 'bg-blue-wash'
                      }`}
                    >
                      <s.Icon className="h-6 w-6 sm:h-7 sm:w-7" />
                    </span>
                  </span>

                  <div className="relative z-10 min-w-0">
                    <h3 className="font-display text-xl font-extrabold text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-[1.8rem]">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-cloud-soft transition-colors duration-300 group-hover:text-white/90 sm:text-[1rem]">
                      {s.text}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {s.chips.map((chip) => (
                        <li
                          key={chip}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-cloud-soft transition-colors duration-300 group-hover:border-white/20 group-hover:bg-white/10 group-hover:text-white"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <span
                    className={`relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-all duration-300 ${
                      warm
                        ? 'group-hover:border-coral group-hover:bg-coral group-hover:text-white'
                        : 'group-hover:border-sky group-hover:bg-sky group-hover:text-ink'
                    }`}
                  >
                    <IconArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
