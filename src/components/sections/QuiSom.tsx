import { Reveal } from '@/components/ui/Reveal';
import { Counter } from '@/components/ui/Counter';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { IconDisc, IconMic, IconSparkles, IconSpeaker } from '@/components/ui/Icons';

const pillars = [
  {
    Icon: IconDisc,
    title: 'DJs',
    text: 'Sessions per a tot tipus de públic, de la cerimònia a l’última cançó.',
  },
  {
    Icon: IconMic,
    title: 'Música en directe',
    text: 'Grups, solistes i bandes versàtils que omplen l’escenari d’energia.',
  },
  {
    Icon: IconSparkles,
    title: 'Espectacles i animació',
    text: 'Shows i performers per sorprendre i emocionar els teus convidats.',
  },
  {
    Icon: IconSpeaker,
    title: 'So, llums i producció',
    text: 'Equips professionals i tècnics per a un muntatge impecable a qualsevol espai.',
  },
];

const stats = [
  { to: 500, suffix: '+', label: 'esdeveniments' },
  { to: 40, suffix: '+', label: 'artistes' },
  { to: 100, suffix: '%', label: 'Catalunya' },
  { to: 360, suffix: '°', label: 'experiència' },
];

export function QuiSom() {
  return (
    <section id="qui-som" className="relative py-20 sm:py-28">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Esquerra: discurs */}
          <Reveal>
            <SectionHeader
              kicker="Qui som"
              title="Tot l’espectacle, sota un mateix sostre"
              lead="A 360Events ens encarreguem de cada detall —artistes, so, llums i producció— perquè tu només et preocupis de gaudir."
            />
          </Reveal>

          {/* Dreta: pilars com a llista, no com a quadrícula de targetes */}
          <div className="divide-y divide-white/8 border-y border-white/8">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="group flex items-start gap-5 py-5 transition-colors sm:py-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-electric-bright transition-all duration-300 group-hover:border-electric/50 group-hover:text-platinum group-hover:shadow-glow-soft">
                    <p.Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-platinum sm:text-xl">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-text-gray">
                      {p.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Xifres */}
        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-10 sm:mt-20 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <dt className="font-display text-[clamp(2.6rem,7vw,4rem)] font-extrabold leading-none text-platinum">
                  <Counter to={s.to} suffix={s.suffix} />
                </dt>
                <dd className="mt-2 text-xs uppercase tracking-[0.15em] text-text-gray sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
