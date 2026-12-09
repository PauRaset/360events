import { cn } from '@/lib/utils';

/**
 * Barres d'equalitzador — motiu de marca (del logotip).
 * Dona "vida musical" sense ser intrusiu. Amb prefers-reduced-motion
 * les barres queden quietes (l'animació global es desactiva).
 */
export function Equalizer({
  bars = 4,
  className,
  barClassName,
  animate = true,
}: {
  bars?: number;
  className?: string;
  barClassName?: string;
  animate?: boolean;
}) {
  const heights = ['45%', '100%', '65%', '85%', '35%', '72%', '55%'];
  const delays = ['0s', '0.18s', '0.36s', '0.12s', '0.28s', '0.05s', '0.22s'];
  return (
    <span
      aria-hidden="true"
      className={cn('inline-flex h-4 items-end gap-[3px]', className)}
    >
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          className={cn(
            'w-[3px] origin-bottom rounded-full bg-current',
            animate && 'animate-eq-bar',
            barClassName,
          )}
          style={{
            height: heights[i % heights.length],
            animationDelay: delays[i % delays.length],
          }}
        />
      ))}
    </span>
  );
}
