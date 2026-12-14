import type { Metadata } from 'next';
import Image from 'next/image';
import { prisma } from '@/lib/prisma';
import { GradientImage } from '@/components/ui/GradientImage';
import { Reveal } from '@/components/ui/Reveal';
import { WeddingPageHero } from '@/components/wedding/WeddingBits';
import { WeddingButton } from '@/components/wedding/WeddingButton';

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  return {
    title: 'Galeria',
    description:
      'Moments de casaments on hem posat la música: cerimònies, banquets i festes arreu de Catalunya.',
  };
}

const TONES = [
  { from: '#F3ECE0', to: '#C4A368' },
  { from: '#EDE3D3', to: '#A07E3C' },
  { from: '#EFE2CB', to: '#8C7A52' },
  { from: '#F3ECE0', to: '#9A8A66' },
];

export default async function WeddingGaleriaPage() {
  const fotos = await prisma.fotoGaleria.findMany({
    where: { actiu: true },
    orderBy: [{ ordre: 'asc' }, { createdAt: 'asc' }],
  });

  // Si encara no hi ha fotos, mostrem una graella de marcadors elegants.
  const placeholders = Array.from({ length: 6 });

  return (
    <>
      <WeddingPageHero
        eyebrow="Galeria"
        title={
          <>
            Moments que{' '}
            <span className="italic text-champagne-deep">es recorden</span>
          </>
        }
        subtitle="Una mostra de l’emoció que portem a cada celebració."
      />

      <section className="bg-ivory">
        <div className="container-page pb-24">
          {fotos.length === 0 ? (
            <>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
                {placeholders.map((_, i) => (
                  <Reveal key={i} delay={(i % 3) * 0.06}>
                    <div className="relative aspect-square overflow-hidden rounded-2xl shadow-veil-soft ring-1 ring-linen">
                      <GradientImage
                        alt={`Casament ${i + 1}`}
                        from={TONES[i % TONES.length].from}
                        to={TONES[i % TONES.length].to}
                        sizes="(max-width: 640px) 50vw, 33vw"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/15 to-transparent" />
                    </div>
                  </Reveal>
                ))}
              </div>
              <p className="mt-10 text-center text-sm text-graphite-mute">
                Aviat ompliarem aquest espai amb fotografies dels nostres casaments.
              </p>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5">
              {fotos.map((foto, i) => (
                <Reveal key={foto.id} delay={(i % 3) * 0.06}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl shadow-veil-soft ring-1 ring-linen">
                    <Image
                      src={foto.url}
                      alt={foto.titol ?? `Casament ${i + 1}`}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, 33vw"
                      className="object-cover grayscale-[0.5] sepia-[0.28] contrast-[0.95] transition-transform duration-700 hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-champagne/12 mix-blend-multiply" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/20 to-transparent" />
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="bg-ivory">
        <div className="container-page pb-24">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-graphite px-8 py-16 text-center shadow-veil sm:px-16 sm:py-20">
            <h2 className="mx-auto max-w-2xl font-serif text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.1] text-ivory">
              El proper casament que recordin pot ser el vostre
            </h2>
            <div className="mt-9 flex justify-center">
              <WeddingButton href="/pressupost" variant="gold">
                Demana pressupost
              </WeddingButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
