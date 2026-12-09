import type { Metadata, Viewport } from 'next';
import { Bricolage_Grotesque, Plus_Jakarta_Sans, Caveat } from 'next/font/google';
import '@/styles/globals.css';
import { site } from '@/lib/site';

// Display · caràcter editorial, viu
const display = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

// Cos · càlid, humà, molt llegible
const body = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

// Accent manuscrit · l'espurna humana (ús molt puntual)
const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-accent',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} · ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.legalName,
  keywords: [
    'esdeveniments',
    'artistes',
    'DJ',
    'música en directe',
    'lloguer so',
    'il·luminació',
    'Catalunya',
    'casaments',
    'festes majors',
  ],
  openGraph: {
    type: 'website',
    locale: 'ca_ES',
    url: site.url,
    siteName: site.legalName,
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} · ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0062D6',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="ca"
      className={`${display.variable} ${body.variable} ${caveat.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
