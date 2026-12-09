import type { Metadata } from 'next';
import { PageHero } from '@/components/sections/PageHero';
import { CtaBand } from '@/components/sections/CtaBand';
import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  IconMic,
  IconSparkles,
  IconSpeaker,
  IconHeart,
  IconBriefcase,
  IconConfetti,
  IconArrowRight,
} from '@/components/ui/Icons';

export function generateMetadata(): Metadata {
  return {
    title: 'Qui som',
    description:
      'Creem experiències úniques a través de la música, l’espectacle i la diversió. Coneix 360Events: contractació artística, producció i lloguer d’equips a Catalunya.',
    alternates: { canonical: '/qui-som' },
  };
}

const queFem = [
  {
    Icon: IconMic,
    title: 'Contractació artística',
    text: 'DJs, orquestres, solistes i espectacles seleccionats per encaixar amb cada moment i cada públic.',
  },
  {
    Icon: IconSparkles,
    title: 'Producció d’esdeveniments',
    text: 'Coordinem cada detall, de la idea al muntatge final, perquè tot surti rodó.',
  },
  {
    Icon: IconSpeaker,
    title: 'Lloguer de so i il·luminació',
    text: 'Material professional i tècnics per garantir una posada en escena impecable.',
  },
];

const arees = [
  { Icon: IconConfetti, label: 'Festes majors' },
  { Icon: IconHeart, label: 'Casaments' },
  { Icon: IconSparkles, label: 'Esdeveniments privats' },
  { Icon: IconBriefcase, label: 'Esdeveniments d’empresa' },
  { Icon: IconHeart, label: 'Celebracions familiars' },
  { Icon: IconBriefcase, label: 'Presentacions comercials' },
  { Icon: IconSparkles, label: 'Esdeveniments culturals' },
];

export default function QuiSomPage() {
  return (
    <>
      <PageHero
        eyebrow="Qui som"
        title={
          <>
            Fem de la música i la{' '}
            <span className="text-blue-wash">diversió</span> la nostra feina
          </>
        }
        subtitle="Som un equip català apassionat pels esdeveniments. Posem tot el nostre saber fer al servei de la teva celebració perquè només t’hagis de preocupar de gaudir."
      >
        <Button href="/contacte">
          Demana pressupost gratuït
          <IconArrowRight className="h-4 w-4" />
        </Button>
        <Button href="/artistes" variant="outline">
          Veure artistes
        </Button>
      </PageHero>

      {/* Missió */}
      <section className="section-dark relative overflow-hidden py-20 sm:py-24">
        <div className="container-page relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 font-accent text-2xl text-coral-soft">
              la nostra missió
            </span>
            <p className="mt-5 font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] text-white">
              Convertim qualsevol esdeveniment en una experiència completa:
              música que connecta, espectacle que emociona i una producció
              tècnica que ho fa possible.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-cloud-soft">
              Treballem arreu de Catalunya amb una mirada de 360°, cuidant cada
              detall des del primer contacte fins a l’última cançó.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Què fem */}
      <section className="section">
        <div className="container-page">
          <SectionHeader
            kicker="Què fem"
            title="Tot l’espectacle, sota un mateix sostre"
            align="center"
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {queFem.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <div className="surface group h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue transition-colors group-hover:bg-blue group-hover:text-white">
                    <s.Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-bold text-ink">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Àrees */}
      <section className="section pt-0">
        <div className="container-page">
          <SectionHeader
            kicker="On treballem"
            title="Cada celebració, la seva experiència"
            align="center"
          />
          <div className="mx-auto mt-10 flex max-w-4xl flex-wrap justify-center gap-3">
            {arees.map((a, i) => (
              <Reveal key={a.label} delay={(i % 4) * 0.05}>
                <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white px-5 py-2.5 text-sm font-medium text-ink shadow-lift-soft transition-colors hover:border-blue hover:text-blue">
                  <a.Icon className="h-4 w-4 text-blue" />
                  {a.label}
                </span>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 text-center">
            <p className="font-accent text-3xl text-coral sm:text-4xl">
              360º diversió · 360º experiència
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="Fem realitat el teu esdeveniment?"
        text="Explica’ns la teva idea i et prepararem una proposta a mida, sense compromís."
        href="/contacte"
      />
    </>
  );
}
