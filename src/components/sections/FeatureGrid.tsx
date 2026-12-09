import type { SVGProps, ComponentType } from 'react';
import { Reveal } from '@/components/ui/Reveal';

export type Feature = {
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  text: string;
};

/** Graella de característiques reutilitzable per a les landings. */
export function FeatureGrid({ features }: { features: Feature[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
      {features.map((f, i) => (
        <Reveal key={f.title} delay={(i % 3) * 0.07}>
          <div className="group relative h-full overflow-hidden rounded-[20px] border border-ink/[0.07] bg-white p-6 shadow-lift-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-7">
            <span className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-warm-wash transition-transform duration-300 group-hover:scale-x-100" />
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue transition-colors duration-300 group-hover:bg-blue group-hover:text-white">
              <f.Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">
              {f.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">
              {f.text}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
