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
    <section id="qui-som" className="section">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <SectionHeader
              kicker="Qui som"
              title={
                <>
                  Tot l’espectacle, sota un{' '}
                  <span className="mark-coral">mateix sostre</span>
                </>
              }
              lead="A 360Events ens encarreguem de cada detall —artistes, so, llums i producció— perquè tu només et preocupis de gaudir."
            />
          </Reveal>

          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="group flex items-start gap-5 py-5 sm:py-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-blue transition-all duration-300 group-hover:bg-blue group-hover:text-white">
                    <p.Icon className="h-6 w-6" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                      {p.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/10 pt-10 sm:mt-20 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <dt className="font-display text-[clamp(2.6rem,7vw,4rem)] font-extrabold leading-none text-ink">
                  <Counter to={s.to} suffix={s.suffix} />
                </dt>
                <dd className="mt-2 text-sm text-ink-soft">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
