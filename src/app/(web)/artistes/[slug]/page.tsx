import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { GradientImage } from '@/components/ui/GradientImage';
import { Equalizer } from '@/components/ui/Equalizer';
import { ReservaForm } from '@/components/ReservaForm';
import { AvailabilityCalendar } from '@/components/AvailabilityCalendar';
import { IconArrowRight, IconSpeaker } from '@/components/ui/Icons';
import { site } from '@/lib/site';
import { toEmbedUrl } from '@/lib/video';

export const dynamic = 'force-dynamic';

const pad = (n: number) => String(n).padStart(2, '0');
const toYmd = (d: Date) =>
  `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;

async function getArtista(slug: string) {
  return prisma.artista.findUnique({ where: { slug } });
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const artista = await getArtista(params.slug);
  if (!artista) {
    return { title: 'Artista no trobat' };
  }
  const description = artista.descripcio.slice(0, 155);
  return {
    title: artista.nom,
    description,
    alternates: { canonical: `/artistes/${artista.slug}` },
    openGraph: {
      title: `${artista.nom} · ${artista.categoria}`,
      description,
      type: 'profile',
    },
  };
}

export default async function ArtistaPage({
  params,
}: {
  params: { slug: string };
}) {
  const artista = await getArtista(params.slug);
  if (!artista) notFound();

  const dies = await prisma.disponibilitat.findMany({
    where: { artistaId: artista.id },
    orderBy: { data: 'asc' },
  });
  const blocked = dies.map((d) => toYmd(d.data));

  const esVeu = artista.categoria.toLowerCase().includes('veu');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': esVeu ? 'Person' : 'MusicGroup',
    name: artista.nom,
    description: artista.descripcio,
    url: `${site.url}/artistes/${artista.slug}`,
    genre: artista.categoria,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero immersiu amb la foto de l'artista */}
      <section className="relative">
        <div className="photo relative h-[70svh] min-h-[460px] w-full overflow-hidden sm:h-[80svh]">
          <GradientImage
            alt={`${artista.nom} — ${artista.categoria}`}
            src={artista.fotos[0] ?? undefined}
            from="#002B7F"
            to="#0B1D3D"
            sizes="100vw"
            priority
            className="scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
          <div className="container-page absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <span className="flex items-center gap-2.5 text-sm font-semibold text-sky">
              <Equalizer bars={4} className="h-4" />
              {artista.categoria}
            </span>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,9vw,6rem)] font-extrabold leading-[0.92] text-white">
              {artista.nom}
            </h1>
          </div>
        </div>

        {/* Descripció + accions */}
        <div className="container-page grid gap-8 py-12 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:py-16">
          <p className="max-w-2xl text-lg leading-relaxed text-ink-soft">
            {artista.descripcio}
          </p>
          <div className="flex flex-col gap-3">
            <a href="#reserva" className="btn-primary w-full">
              Sol·licitar pressupost
              <IconArrowRight className="h-4 w-4" />
            </a>
            <div className="flex gap-3">
              <a href="#disponibilitat" className="btn-outline flex-1">
                Disponibilitat
              </a>
              <a href="#reserva" className="btn-outline flex-1">
                Reservar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de fotos */}
      {artista.fotos.length > 1 ? (
        <section className="container-page py-8">
          <h2 className="mb-6 font-display text-2xl font-bold text-ink sm:text-3xl">
            Galeria
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {artista.fotos.slice(1).map((foto, i) => (
              <div
                key={i}
                className="photo group relative aspect-[4/5] overflow-hidden rounded-[18px] shadow-lift-soft"
              >
                <GradientImage
                  alt={`${artista.nom} — imatge ${i + 2}`}
                  src={foto}
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Vídeos */}
      {artista.videos.length > 0 ? (
        <section className="container-page py-10">
          <h2 className="mb-6 font-display text-2xl font-bold text-ink">Vídeos</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {artista.videos.map((url, i) => (
              <div
                key={i}
                className="relative aspect-video overflow-hidden rounded-2xl bg-ink-2 shadow-lift-soft"
              >
                <iframe
                  src={toEmbedUrl(url)}
                  title={`${artista.nom} — vídeo ${i + 1}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Rider tècnic */}
      {artista.riderTecnic ? (
        <section className="container-page py-10">
          <div className="surface p-7">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-ink">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue">
                <IconSpeaker className="h-5 w-5" />
              </span>
              Rider tècnic
            </h2>
            <p className="mt-4 leading-relaxed text-ink-soft">
              {artista.riderTecnic}
            </p>
          </div>
        </section>
      ) : null}

      {/* Disponibilitat */}
      <section id="disponibilitat" className="container-page scroll-mt-24 py-10">
        <h2 className="mb-2 font-display text-2xl font-bold text-ink">
          Disponibilitat
        </h2>
        <p className="mb-6 max-w-2xl text-sm text-ink-soft">
          Consulta els dies ocupats abans de demanar pressupost. Si el teu dia
          apareix lliure, molt millor!
        </p>
        <div className="max-w-xl">
          <AvailabilityCalendar artistaId={artista.id} initialBlocked={blocked} />
        </div>
      </section>

      {/* Formulari de reserva */}
      <section id="reserva" className="scroll-mt-24 bg-cloud-2/60 py-16">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-blue">
                <Equalizer bars={4} className="h-4" />
                Reserva
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-ink sm:text-4xl">
                Sol·licita {artista.nom} per al teu esdeveniment
              </h2>
              <p className="mt-4 text-ink-soft">
                Omple el formulari i et farem un pressupost a mida, sense
                compromís.
              </p>
            </div>
            <ReservaForm artistaId={artista.id} artistaNom={artista.nom} />
          </div>
        </div>
      </section>
    </>
  );
}
