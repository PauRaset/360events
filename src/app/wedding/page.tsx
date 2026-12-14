import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { GradientImage } from '@/components/ui/GradientImage';
import { Reveal } from '@/components/ui/Reveal';
import { WeddingButton } from '@/components/wedding/WeddingButton';

export const dynamic = 'force-dynamic';

const WARM = { from: '#EDE3D3', to: '#A07E3C' };

// Imatge del hero (provisional, fàcilment canviable per una foto real).
const HERO_IMG =
  'https://d8j0ntlcm91z4.cloudfront.net/user_345x0MX6Y2hUEF3iY8ftVaxrT0I/hf_20261214_122729_ae5baa65-9682-4ef8-aa9e-82b247db4bf1.png';

const serveis = [
  {
    n: '01',
    title: 'Música en directe',
    text: 'Grups, solistes i cantants per a la cerimònia, el còctel i el banquet. El so perfecte per a cada moment del dia.',
  },
  {
    n: '02',
    title: 'DJ & festa',
    text: 'DJs especialitzats en casaments per omplir la pista fins a l’últim ball, amb un so impecable i sense interrupcions.',
  },
  {
    n: '03',
    title: 'So, llum i producció',
    text: 'Il·luminació d’ambient, so professional i coordinació tècnica perquè tot flueixi sense que us n’hàgiu de preocupar.',
  },
];

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.35em] text-champagne-deep">
      <span className="h-px w-8 bg-champagne/60" />
      {children}
    </span>
  );
}

export default async function WeddingHome() {
  let artistes = await prisma.artista.findMany({
    where: { actiu: true, mostrarWedding: true },
    orderBy: [{ destacat: 'desc' }, { nom: 'asc' }],
    take: 4,
  });
  // Mentre no hi hagi artistes marcats per a bodes, mostrem una mostra.
  if (artistes.length === 0) {
    artistes = await prisma.artista.findMany({
      where: { actiu: true },
      orderBy: { createdAt: 'desc' },
      take: 4,
    });
  }

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-ivory">
        <div className="pointer-events-none absolute inset-0 bg-ivory-veil" />
        <div className="container-page relative grid items-center gap-12 pb-20 pt-36 lg:min-h-[92svh] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-40">
          <div>
            <Reveal>
              <Kicker>Bodes · Catalunya</Kicker>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 font-serif text-[clamp(3.2rem,8vw,6rem)] font-medium leading-[0.98] tracking-[-0.01em] text-graphite">
                El dia més
                <br />
                important,
                <br />
                <span className="italic text-champagne-deep">amb la música justa.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-8 max-w-md text-[1.02rem] leading-relaxed text-graphite-soft">
                Música en directe, DJs, so i il·luminació per a casaments amb
                ànima. Cuidem cada detall sonor perquè només us hàgiu de
                preocupar de gaudir del vostre gran dia.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <WeddingButton href="/pressupost" variant="primary">
                  Demana pressupost
                </WeddingButton>
                <WeddingButton href="/artistes" variant="outline">
                  Descobreix els artistes
                </WeddingButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] shadow-veil ring-1 ring-champagne/25">
                <GradientImage
                  alt="Casament"
                  src={HERO_IMG}
                  from="#EFE2CB"
                  to={WARM.to}
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  priority
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/20 via-transparent to-ivory/20" />
              </div>
              {/* Marc fi d'or */}
              <div className="pointer-events-none absolute -inset-3 -z-0 rounded-[2.4rem] border border-champagne/30" />
              <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-ivory px-6 py-4 shadow-veil-soft sm:block">
                <p className="font-serif text-2xl font-semibold text-graphite">+200</p>
                <p className="text-xs uppercase tracking-[0.2em] text-graphite-mute">
                  casaments
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* INTRO */}
      <section className="bg-ivory">
        <div className="container-page border-t border-linen py-20 text-center sm:py-28">
          <Reveal>
            <Kicker>Qui som</Kicker>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-8 max-w-3xl font-serif text-[clamp(1.7rem,3.6vw,2.7rem)] font-medium leading-[1.3] text-graphite">
              Som la divisió de bodes de{' '}
              <span className="text-champagne-deep">360 Events</span>. Portem anys
              posant música i emoció a les celebracions més especials de
              Catalunya, amb la cura i l’elegància que un casament mereix.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SERVEIS */}
      <section id="serveis" className="bg-ivory-2">
        <div className="container-page py-20 sm:py-28">
          <div className="max-w-2xl">
            <Reveal>
              <Kicker>Què oferim</Kicker>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="mt-6 font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-medium leading-[1.05] text-graphite">
                Tot el so del vostre dia, en bones mans
              </h2>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-linen/70 sm:grid-cols-3">
            {serveis.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="group h-full bg-ivory p-8 transition-colors duration-500 hover:bg-ivory-3 sm:p-10">
                  <span className="font-serif text-xl text-champagne">{s.n}</span>
                  <span className="mt-6 block h-px w-10 bg-champagne/50" />
                  <h3 className="mt-6 font-serif text-2xl font-semibold text-graphite">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-graphite-soft">
                    {s.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ARTISTES */}
      <section className="bg-ivory">
        <div className="container-page py-20 sm:py-28">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-xl">
              <Reveal>
                <Kicker>El talent</Kicker>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-6 font-serif text-[clamp(2.2rem,5vw,3.4rem)] font-medium leading-[1.05] text-graphite">
                  Artistes per a un dia irrepetible
                </h2>
              </Reveal>
            </div>
            <Reveal delay={0.12}>
              <Link
                href="/artistes"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-champagne-deep transition-colors hover:text-graphite"
              >
                Veure tots →
              </Link>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {artistes.map((a, i) => (
              <Reveal key={a.id} delay={i * 0.06}>
                <Link href={`/artistes/${a.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-veil-soft ring-1 ring-linen">
                    <GradientImage
                      alt={a.nom}
                      src={a.fotos[0] ?? undefined}
                      from={WARM.from}
                      to={WARM.to}
                      sizes="(max-width: 1024px) 45vw, 22vw"
                      className="grayscale-[0.55] sepia-[0.3] contrast-[0.95] transition-transform duration-[1200ms] group-hover:scale-105"
                    />
                    {/* Tractament editorial: tot harmonitza amb el to marfil/or */}
                    <div className="pointer-events-none absolute inset-0 bg-champagne/15 mix-blend-multiply" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/25 via-transparent to-transparent" />
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-graphite">
                    {a.nom}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.18em] text-graphite-mute">
                    {a.categoria}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONI */}
      <section className="bg-graphite text-ivory">
        <div className="container-page py-20 text-center sm:py-28">
          <Reveal>
            <span className="font-serif text-6xl leading-none text-champagne">“</span>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mx-auto mt-4 max-w-3xl font-serif text-[clamp(1.6rem,3.4vw,2.5rem)] font-medium italic leading-[1.3] text-ivory">
              Van convertir el nostre casament en una festa que els convidats
              encara recorden. Professionals, propers i amb un gust exquisit.
            </p>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-8 text-xs uppercase tracking-[0.25em] text-champagne-soft">
              Marta &amp; Jordi · Girona
            </p>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ivory">
        <div className="container-page py-20 sm:py-28">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-champagne-wash px-8 py-16 text-center shadow-veil sm:px-16 sm:py-20">
            <Reveal>
              <h2 className="mx-auto max-w-2xl font-serif text-[clamp(2rem,4.5vw,3.2rem)] font-semibold leading-[1.1] text-graphite">
                Expliquem-nos com imagineu el vostre dia
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mx-auto mt-5 max-w-xl text-graphite/80">
                Us preparem una proposta a mida, sense compromís.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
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
