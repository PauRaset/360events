import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import logo from '../../../public/logo-360events.png';

/**
 * Logotip real de 360 Events (emblema circular amb equalitzador).
 */
export function Logo({
  className,
  size = 48,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Link
      href="/"
      aria-label="360 Events · inici"
      className={cn('group inline-flex items-center', className)}
    >
      <Image
        src={logo}
        alt="360 Events"
        width={size}
        height={size}
        priority
        className="h-auto w-auto drop-shadow-[0_2px_8px_rgba(7,20,46,0.18)] transition-transform duration-500 group-hover:scale-105"
        style={{ height: size, width: 'auto' }}
      />
    </Link>
  );
}
