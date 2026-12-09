import Link from 'next/link';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { IconMic, IconSpeaker, IconSparkles, IconArrowRight } from '@/components/ui/Icons';

const services = [
  {
    Icon: IconMic,
    title: 'Contractació artística',
    text: 'DJs, grups, solistes i espectacles seleccionats per a cada moment de la festa.',
    href: '/artistes',
    chips: ['DJs', 'Música en directe', 'Tributs', 'Animació'],
  },
  {
    Icon: IconSpeaker,
    title: 'Lloguer d’equips',
    text: 'So i il·luminació professional, muntatge inclòs, per a esdeveniments petits i mitjans.',
    href: '/lloguer-equips',
    chips: ['So', 'Il·luminació', 'Escenaris', 'DJ booth'],
  },
  {
    Icon: IconSparkles,
    title: 'Producció integral',
    text: 'Coordinació tècnica i creativa de principi a fi perquè tot surti rodó.',
    href: '/contacte',
    chips: ['Tècnics', 'Muntatge', 'Coordinació', 'Logística'],
  },
];

export function Serveis() {
  return (
    <section id="serveis" className="relative py-20 sm:py-28">
      <div className="container-page">
        <SectionHeader
          kicker="Què fem"
          title={
            <>
              Solucions <span className="text-stage">360°</span> per al teu
              esdeveniment
            </>
          }
          lead="Un sol equip per a la part artística, la tècnica i la producció. Tria per on comences."
        />

        <div className="mt-10 grid gap-4 sm:gap-6 md:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <Link
                href={s.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-panel/60 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-transparent sm:p-8"
              >
                {/* Vora degradada al hover */}
                <span className="pointer-events-none absolute inset-0 rounded-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:linear-gradient(130deg,rgba(30,123,255,0.5),rgba(177,75,255,0.5))] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)] [mask-composite:exclude] [-webkit-mask-composite:xor] p-px" />
                <span className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-electric/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-electric/30 bg-electric/10 text-electric-bright">
                  <s.Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-display text-xl font-bold text-platinum sm:text-2xl">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-gray">
                  {s.text}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.chips.map((chip) => (
                    <li
                      key={chip}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-silver"
                    >
                      {chip}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-electric-bright">
                  Descobrir
                  <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
