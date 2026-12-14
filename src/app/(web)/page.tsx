import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { Hero, type HeroArtista } from '@/components/sections/Hero';
import { MarqueeBand } from '@/components/sections/MarqueeBand';
import { QuiSom } from '@/components/sections/QuiSom';
import { Serveis } from '@/components/sections/Serveis';
import { ArtistesDestacats } from '@/components/sections/ArtistesDestacats';
import { TipusEsdeveniment } from '@/components/sections/TipusEsdeveniment';
import { CallbackBand } from '@/components/sections/CallbackBand';
import { localBusinessJsonLd } from '@/lib/jsonld';
import { site } from '@/lib/site';

// La home mostra artistes destacats des de la base de dades.
export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  return {
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
    alternates: { canonical: '/' },
  };
}

export default async function HomePage() {
  // Artistes per al hero: destacats i actius; si no n'hi ha, els actius.
  let heroArtistes = await prisma.artista.findMany({
    where: { actiu: true, destacat: true, mostrarEvents: true },
    orderBy: { nom: 'asc' },
    take: 3,
  });
  if (heroArtistes.length === 0) {
    heroArtistes = await prisma.artista.findMany({
      where: { actiu: true, mostrarEvents: true },
      orderBy: { createdAt: 'desc' },
      take: 3,
    });
  }
  const artistes: HeroArtista[] = heroArtistes.map((a) => ({
    slug: a.slug,
    nom: a.nom,
    categoria: a.categoria,
    foto: a.fotos[0] ?? null,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        // JSON-LD LocalBusiness per a cercadors
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd()),
        }}
      />
      <Hero artistes={artistes} />
      <MarqueeBand />
      <QuiSom />
      <Serveis />
      <ArtistesDestacats />
      <TipusEsdeveniment />
      <CallbackBand />
    </>
  );
}
