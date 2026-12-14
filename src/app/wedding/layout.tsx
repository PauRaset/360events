import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { WeddingNavbar } from '@/components/wedding/WeddingNavbar';
import { WeddingFooter } from '@/components/wedding/WeddingFooter';

// Serif elegant (display) allotjat localment
const serif = localFont({
  src: [
    { path: '../fonts/CormorantGaramond-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/CormorantGaramond-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: '360 Wedding · Música i producció per a casaments',
    template: '%s · 360 Wedding',
  },
  description:
    'Música en directe, DJs, so, il·luminació i producció per a casaments amb ànima arreu de Catalunya. Una divisió de 360 Events.',
  openGraph: {
    type: 'website',
    locale: 'ca_ES',
    siteName: '360 Wedding',
    title: '360 Wedding · Música i producció per a casaments',
    description:
      'Música, espectacle i producció per a casaments amb ànima arreu de Catalunya.',
  },
};

export default function WeddingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className={`${serif.variable} flex min-h-screen flex-col bg-ivory font-body text-graphite antialiased`}
    >
      <WeddingNavbar />
      <main className="flex-1">{children}</main>
      <WeddingFooter />
    </div>
  );
}
