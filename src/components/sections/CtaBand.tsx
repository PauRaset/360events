import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
import { Arc } from '@/components/ui/Arc';
import { Equalizer } from '@/components/ui/Equalizer';
import { IconArrowRight, IconPhone } from '@/components/ui/Icons';
import { site } from '@/lib/site';

/** Banda de crida a l'acció reutilitzable al final de les landings. */
export function CtaBand({
  title,
  text,
  href,
}: {
  title: string;
  text: string;
  href: string;
}) {
  return (
    <section className="container-page py-16 sm:py-24">
      <Reveal>
        <div className="section-dark relative overflow-hidden rounded-[32px] p-8 sm:p-14">
          <Arc
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 opacity-40"
            dash="340 120"
            width={1.5}
            spin
          />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-coral/20 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="flex items-center gap-2.5 text-sky">
                <Equalizer bars={4} className="h-4" />
                <span className="text-sm font-semibold">Fem-ho realitat</span>
              </span>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,4.5vw,3rem)] font-extrabold leading-[1.02] text-white">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-cloud-soft">{text}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={href} className="w-full sm:w-auto">
                Demana pressupost
                <IconArrowRight className="h-4 w-4" />
              </Button>
              <Button href={site.contact.phoneHref} variant="on-dark" className="w-full sm:w-auto">
                <IconPhone className="h-4 w-4" />
                {site.contact.phone}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
