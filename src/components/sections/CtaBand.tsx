import { Reveal } from '@/components/ui/Reveal';
import { Button } from '@/components/ui/Button';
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
        <div className="relative overflow-hidden rounded-[28px] border border-white/12 bg-base-2 p-8 sm:p-14">
          {/* Llum d'escenari */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-electric/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-magenta/20 blur-3xl" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(1.8rem,4.5vw,3rem)] font-extrabold leading-[1.03] text-platinum">
                {title}
              </h2>
              <p className="mt-4 max-w-xl text-text-gray">{text}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Button href={href} className="w-full sm:w-auto">
                Demana pressupost
                <IconArrowRight className="h-4 w-4" />
              </Button>
              <Button
                href={site.contact.phoneHref}
                variant="ghost"
                className="w-full sm:w-auto"
              >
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
