import type { Metadata } from 'next';
import { GradientImage } from '@/components/ui/GradientImage';
import { Reveal } from '@/components/ui/Reveal';
import { WeddingPageHero, WeddingKicker } from '@/components/wedding/WeddingBits';
import { WeddingButton } from '@/components/wedding/WeddingButton';

export function generateMetadata(): Metadata {
  return {
    title: 'Serveis',
    description:
      'Música en directe, DJs, so i il·luminació i producció tècnica per a casaments. Tot el so del vostre gran dia, en bones mans.',
  };
}

const WARM = { from: '#EDE3D3', to: '#A07E3C' };
const SOFT = { from: '#F3ECE0', to: '#C4A368' };

const serveis = [
  {
    n: '01',
    title: 'Música en directe',
    text: 'Grups, solistes i cantants per acompanyar cada moment: la cerimònia, l’aperitiu, el banquet i el primer ball. Veus i formacions que creen l’atmosfera exacta que busqueu.',
    punts: ['Cerimònia & vots', 'Còctel i aperitiu', 'Banquet', 'Primer ball'],
    g: SOFT,
  },
  {
    n: '02',
    title: 'DJ & festa',
    text: 'DJs especialitzats en casaments que llegeixen la pista i la mantenen plena fins a l’últim tema. So impecable, transicions suaus i la música que us representa.',
    punts: ['Sessió a mida', 'So professional', 'Micròfons sense fil', 'Fins a l’hora que vulgueu'],
    g: WARM,
  },
  {
    n: '03',
    title: 'So, llum i producció',
    text: 'Il·luminació d’ambient, so dimensionat per a cada espai i coordinació tècnica integral. Ens ocupem de tot perquè vosaltres només gaudiu del dia.',
    punts: ['Il·luminació d’ambient', 'So per a exteriors i interiors', 'Muntatge i desmuntatge', 'Coordinació amb l’espai'],
    g: { from: '#EFE2CB', to: '#A07E3C' },
  },
];

const passos = [
  { n: '01', t: 'Ens expliqueu la vostra idea', d: 'Data, lloc, estil i com imagineu la música del dia.' },
  { n: '02', t: 'Us preparem una proposta', d: 'A mida i sense compromís, amb els artistes i el muntatge adients.' },
  { n: '03', t: 'Ho deixem tot a punt', d: 'Coordinem els detalls tècnics amb el vostre espai i equip.' },
  { n: '04', t: 'Gaudiu del vostre dia', d: 'Nosaltres ens encarreguem que tot soni perfecte.' },
];

export default function WeddingServeisPage() {
  return (
    <>
      <WeddingPageHero
        eyebrow="Què oferim"
        title={
          <>
            Tot el so del vostre dia,{' '}
            <span className="italic text-champagne-deep">en bones mans</span>
          </>
        }
        subtitle="Des de la primera nota de la cerimònia fins a l’últim ball de la nit."
      />

      {/* Serveis alternats */}
      <section className="bg-ivory">
        <div className="container-page space-y-20 pb-24 sm:space-y-28">
          {serveis.map((s, i) => (
            <div
              key={s.n}
              className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >
              <Reveal>
                <div className="relative mx-auto w-full max-w-md">
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-veil ring-1 ring-champagne/20">
                    <GradientImage
                      alt={s.title}
                      from={s.g.from}
                      to={s.g.to}
                      sizes="(max-width: 1024px) 85vw, 42vw"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/15 to-transparent" />
                  </div>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <div>
                  <span className="font-serif text-xl text-champagne">{s.n}</span>
                  <h2 className="mt-3 font-serif text-[clamp(2rem,4vw,3rem)] font-medium leading-[1.05] text-graphite">
                    {s.title}
                  </h2>
                  <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-graphite-soft">
                    {s.text}
                  </p>
                  <ul className="mt-7 grid grid-cols-2 gap-x-6 gap-y-3">
                    {s.punts.map((p) => (
                      <li
                        key={p}
                        className="flex items-center gap-2.5 text-sm text-graphite"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Procés */}
      <section className="bg-ivory-2">
        <div className="container-page py-20 sm:py-28">
          <div className="max-w-2xl">
            <Reveal>
              <WeddingKicker>Com treballem</WeddingKicker>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-medium leading-[1.05] text-graphite">
                Senzill, de principi a fi
              </h2>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-linen/70 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <div className="h-full bg-ivory p-8">
                  <span className="font-serif text-2xl text-champagne">{p.n}</span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-graphite">
                    {p.t}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-graphite-soft">
                    {p.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ivory">
        <div className="container-page py-20 sm:py-28">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-champagne-wash px-8 py-16 text-center shadow-veil sm:px-16 sm:py-20">
            <Reveal>
              <h2 className="mx-auto max-w-2xl font-serif text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[1.1] text-graphite">
                Posem música al vostre gran dia
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-9 flex justify-center">
                <WeddingButton href="/pressupost" variant="primary">
                  Demana el teu pressupost
                </WeddingButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
