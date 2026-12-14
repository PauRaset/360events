import { prisma } from '@/lib/prisma';
import { Reveal } from '@/components/ui/Reveal';
import { ArtistCard } from '@/components/ui/ArtistCard';
import { SectionHeader } from '@/components/ui/SectionHeader';

export async function ArtistesDestacats() {
  // Artistes destacats i actius; si no n'hi ha cap de destacat, mostrem els actius.
  let artistes = await prisma.artista.findMany({
    where: { actiu: true, destacat: true, mostrarEvents: true },
    orderBy: { nom: 'asc' },
    take: 6,
  });
  if (artistes.length === 0) {
    artistes = await prisma.artista.findMany({
      where: { actiu: true, mostrarEvents: true },
      orderBy: { createdAt: 'desc' },
      take: 6,
    });
  }

  if (artistes.length === 0) return null;

  return (
    <section className="section">
      <div className="container-page">
        <SectionHeader
          kicker="Els nostres artistes"
          title={
            <>
              Talent que fa <span className="mark-coral">vibrar la pista</span>
            </>
          }
          lead="DJs, orquestres i veus en directe triats un a un. Fes clic i descobreix cadascun."
          action={{ href: '/artistes', label: 'Veure tots els artistes' }}
        />

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
          {artistes.map((a, i) => (
            <Reveal key={a.id} delay={(i % 3) * 0.08}>
              <ArtistCard
                slug={a.slug}
                nom={a.nom}
                tag={a.categoria}
                index={i}
                foto={a.fotos[0]}
                priority={i < 2}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
