import type { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { GradientImage } from '@/components/ui/GradientImage';
import { Reveal } from '@/components/ui/Reveal';
import { WeddingPageHero } from '@/components/wedding/WeddingBits';

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  return {
    title: 'Artistes',
    description:
      'DJs, grups i veus en directe seleccionats per posar música i emoció al vostre casament a Catalunya.',
  };
}

const WARM = { from: '#EDE3D3', to: '#A07E3C' };

export default async function WeddingArtistesPage() {
  let artistes = await prisma.artista.findMany({
    where: { actiu: true, mostrarWedding: true },
    orderBy: [{ destacat: 'desc' }, { nom: 'asc' }],
  });
  if (artistes.length === 0) {
    artistes = await prisma.artista.findMany({
      where: { actiu: true },
      orderBy: [{ destacat: 'desc' }, { nom: 'asc' }],
    });
  }

  return (
    <>
      <WeddingPageHero
        eyebrow="El talent"
        title={
          <>
            Artistes per a un dia{' '}
            <span className="italic text-champagne-deep">irrepetible</span>
          </>
        }
        subtitle="Seleccionats un a un per a casaments. Veu en directe, DJs i formacions que s’adapten a cada moment de la celebració."
      />

      <section className="bg-ivory">
        <div className="container-page pb-24">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-3">
            {artistes.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) * 0.06}>
                <Link href={`/artistes/${a.slug}`} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-veil-soft ring-1 ring-linen">
                    <GradientImage
                      alt={a.nom}
                      src={a.fotos[0] ?? undefined}
                      from={WARM.from}
                      to={WARM.to}
                      sizes="(max-width: 1024px) 45vw, 30vw"
                      priority={i < 3}
                      className="grayscale-[0.55] sepia-[0.3] contrast-[0.95] transition-transform duration-[1200ms] group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-champagne/15 mix-blend-multiply" />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-graphite/25 via-transparent to-transparent" />
                  </div>
                  <h2 className="mt-4 font-serif text-xl font-semibold text-graphite">
                    {a.nom}
                  </h2>
                  <p className="text-xs uppercase tracking-[0.18em] text-graphite-mute">
                    {a.categoria}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
