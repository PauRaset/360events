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
          <div className="group relative h-full overflow-hidden rounded-[20px] border border-white/10 bg-panel/50 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-electric/40 hover:bg-panel/70 sm:p-7">
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-electric/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric/30 bg-electric/10 text-electric-bright transition-colors group-hover:bg-electric/20">
              <f.Icon className="h-6 w-6" />
            </span>
            <h3 className="mt-5 font-display text-lg font-bold text-platinum">
              {f.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-text-gray">
              {f.text}
            </p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
