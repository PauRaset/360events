import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { GradientImage } from '@/components/ui/GradientImage';
import { Reveal } from '@/components/ui/Reveal';
import { WeddingKicker } from '@/components/wedding/WeddingBits';
import { WeddingButton } from '@/components/wedding/WeddingButton';

export const dynamic = 'force-dynamic';

const WARM = { from: '#EDE3D3', to: '#A07E3C' };

async function getArtista(slug: string) {
  return prisma.artista.findFirst({ where: { slug, actiu: true } });
}

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const a = await getArtista(params.slug);
  if (!a) return { title: 'Artista no trobat' };
  return {
    title: a.nom,
    description: a.descripcio.slice(0, 160),
  };
}

export default async function WeddingArtistaDetail({
  params,
}: {
  params: { slug: string };
}) {
  const a = await getArtista(params.slug);
  if (!a) notFound();

  return (
    <section className="bg-ivory">
      <div className="container-page grid gap-12 pb-24 pt-36 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pt-44">
        <Reveal>
          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-veil ring-1 ring-champagne/20">
              <GradientImage
                alt={a.nom}
                src={a.fotos[0] ?? undefined}
                from={WARM.from}
                to={WARM.to}
                sizes="(max-width: 1024px) 85vw, 42vw"
                priority
                className="grayscale-[0.5] sepia-[0.3] contrast-[0.95]"
              />
              <div className="pointer-events-none absolute inset-0 bg-champagne/12 mix-blend-multiply" />
            </div>
            <div className="pointer-events-none absolute -inset-3 -z-0 rounded-[2.4rem] border border-champagne/25" />
          </div>
        </Reveal>

        <div className="flex flex-col justify-center">
          <Reveal>
            <WeddingKicker>{a.categoria}</WeddingKicker>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-[clamp(2.6rem,6vw,4.4rem)] font-medium leading-[1.02] text-graphite">
              {a.nom}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-7 max-w-xl whitespace-pre-line text-[1.02rem] leading-relaxed text-graphite-soft">
              {a.descripcio}
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <WeddingButton href="/pressupost" variant="primary">
                Demana pressupost
              </WeddingButton>
              <Link
                href="/artistes"
                className="inline-flex items-center justify-center text-xs font-semibold uppercase tracking-[0.2em] text-champagne-deep transition-colors hover:text-graphite"
              >
                ← Tots els artistes
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
