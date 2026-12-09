import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { GradientImage } from '@/components/ui/GradientImage';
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

  // Si no hi ha fotos reals, el hero mostra un degradat de marca.
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero immersiu amb la foto de l'artista */}
      <section className="relative">
        <div className="relative h-[70svh] min-h-[440px] w-full overflow-hidden sm:h-[78svh]">
          <GradientImage
            alt={`${artista.nom} — ${artista.categoria}`}
            src={artista.fotos[0] ?? undefined}
            from="#0A2A66"
            to="#0C1122"
            sizes="100vw"
            priority
            className="scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-electric/15 via-transparent to-magenta/15 mix-blend-soft-light" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-base/55 to-base/10" />
          <div className="container-page absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <span className="kicker">{artista.categoria}</span>
            <h1 className="mt-4 font-display text-[clamp(2.6rem,9vw,6rem)] font-extrabold leading-[0.92] text-white">
              {artista.nom}
            </h1>
          </div>
        </div>

        {/* Descripció + accions */}
        <div className="container-page grid gap-8 py-10 lg:grid-cols-[1.4fr_1fr] lg:items-start lg:py-14">
          <p className="max-w-2xl text-lg leading-relaxed text-silver">
            {artista.descripcio}
          </p>
          <div className="flex flex-col gap-3">
            <a href="#reserva" className="btn-primary w-full">
              Sol·licitar pressupost
              <IconArrowRight className="h-4 w-4" />
            </a>
            <div className="flex gap-3">
              <a href="#disponibilitat" className="btn-ghost flex-1">
                Disponibilitat
              </a>
              <a href="#reserva" className="btn-ghost flex-1">
                Reservar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Galeria de fotos */}
      {artista.fotos.length > 1 ? (
        <section className="container-page py-10">
          <h2 className="mb-6 font-display text-2xl font-bold text-platinum sm:text-3xl">
            Galeria
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {artista.fotos.slice(1).map((foto, i) => (
              <div
                key={i}
                className="group relative aspect-[4/5] overflow-hidden rounded-[18px] border border-white/10"
              >
                <GradientImage
                  alt={`${artista.nom} — imatge ${i + 2}`}
                  src={foto}
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-electric/10 to-magenta/10 mix-blend-soft-light" />
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {/* Vídeos */}
      <section className="container-page py-12">
        <h2 className="mb-6 font-display text-2xl font-bold text-platinum">
          Vídeos
        </h2>
        {artista.videos.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {artista.videos.map((url, i) => (
              <div
                key={i}
                className="relative aspect-video overflow-hidden rounded-2xl border border-white/10"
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
        ) : (
          <p className="panel p-6 text-text-gray">
            Aviat afegirem vídeos d’actuacions de {artista.nom}.
          </p>
        )}
      </section>

      {/* Rider tècnic */}
      {artista.riderTecnic ? (
        <section className="container-page py-12">
          <div className="panel p-7">
            <h2 className="flex items-center gap-3 font-display text-2xl font-bold text-platinum">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-electric/30 bg-electric/10 text-electric-bright">
                <IconSpeaker className="h-5 w-5" />
              </span>
              Rider tècnic
            </h2>
            <p className="mt-4 leading-relaxed text-text-gray">
              {artista.riderTecnic}
            </p>
          </div>
        </section>
      ) : null}

      {/* Disponibilitat */}
      <section id="disponibilitat" className="container-page scroll-mt-24 py-12">
        <h2 className="mb-2 font-display text-2xl font-bold text-platinum">
          Disponibilitat
        </h2>
        <p className="mb-6 max-w-2xl text-sm text-text-gray">
          Consulta els dies ocupats abans de demanar pressupost. Si el teu dia
          apareix lliure, molt millor!
        </p>
        <div className="max-w-xl">
          <AvailabilityCalendar
            artistaId={artista.id}
            initialBlocked={blocked}
          />
        </div>
      </section>

      {/* Formulari de reserva */}
      <section id="reserva" className="container-page scroll-mt-24 py-16">
        <div className="mx-auto max-w-3xl">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-electric-bright">
              Reserva
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
              Sol·licita {artista.nom} per al teu esdeveniment
            </h2>
            <p className="mt-4 text-text-gray">
              Omple el formulari i et farem un pressupost a mida, sense
              compromís.
            </p>
          </div>
          <ReservaForm artistaId={artista.id} artistaNom={artista.nom} />
        </div>
      </section>
    </>
  );
}
