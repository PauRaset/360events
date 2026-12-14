import type { Metadata } from 'next';
import { Reveal } from '@/components/ui/Reveal';
import { WeddingKicker } from '@/components/wedding/WeddingBits';
import { WeddingContacteForm } from '@/components/wedding/WeddingContacteForm';

export function generateMetadata(): Metadata {
  return {
    title: 'Demana pressupost',
    description:
      'Demaneu un pressupost a mida per a la música del vostre casament. Sense compromís.',
  };
}

const garanties = [
  'Proposta personalitzada i sense compromís',
  'Especialistes en casaments arreu de Catalunya',
  'Una sola interlocució per a música, so i llum',
];

export default function WeddingPressupostPage() {
  return (
    <section className="relative overflow-hidden bg-ivory">
      <div className="pointer-events-none absolute inset-0 bg-ivory-veil" />
      <div className="container-page relative pb-24 pt-36 sm:pt-44">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="flex justify-center">
              <WeddingKicker>Pressupost</WeddingKicker>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-7 font-serif text-[clamp(2.6rem,6vw,4.4rem)] font-medium leading-[1.02] text-graphite">
              Comencem a imaginar{' '}
              <span className="italic text-champagne-deep">el vostre dia</span>
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mx-auto mt-6 max-w-xl text-[1.02rem] leading-relaxed text-graphite-soft">
              Expliqueu-nos els detalls bàsics i us prepararem una proposta a
              mida. Només us ocuparà un minut.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
            {garanties.map((g) => (
              <li
                key={g}
                className="flex items-center gap-2.5 text-center text-sm text-graphite-soft"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-champagne" />
                {g}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mx-auto mt-12 max-w-3xl">
          <Reveal delay={0.12}>
            <WeddingContacteForm guided defaultAssumpte="Pressupost casament" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
