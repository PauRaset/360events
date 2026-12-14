import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { ArtistCard } from '@/components/ui/ArtistCard';
import { PageHero } from '@/components/sections/PageHero';
import { Reveal } from '@/components/ui/Reveal';

// Sempre dades fresques de la BD (sense generació estàtica en build).
export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  return {
    title: 'Artistes',
    description:
      'Descobreix els DJs, grups i espectacles que pots contractar amb 360Events per al teu esdeveniment a Catalunya.',
    alternates: { canonical: '/artistes' },
  };
}

export default async function ArtistesPage() {
  const artistes = await prisma.artista.findMany({
    where: { actiu: true, mostrarEvents: true },
    orderBy: [{ destacat: 'desc' }, { nom: 'asc' }],
  });

  return (
    <>
      <PageHero
        eyebrow="Artistes"
        title={
          <>
            El millor talent per <span className="text-blue-wash">fer vibrar</span>{' '}
            la teva festa
          </>
        }
        subtitle="DJs, orquestres i veus en directe seleccionats un a un. Consulta la disponibilitat i demana pressupost en un clic."
      />

      <section className="container-page pb-24">
        {artistes.length === 0 ? (
          <p className="mt-10 text-center text-ink-soft">
            Aviat publicarem aquí el nostre catàleg d’artistes.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {artistes.map((a, i) => (
              <Reveal key={a.id} delay={(i % 3) * 0.07}>
                <ArtistCard
                  slug={a.slug}
                  nom={a.nom}
                  tag={a.categoria}
                  index={i}
                  foto={a.fotos[0]}
                  priority={i < 3}
                />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
