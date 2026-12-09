import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/globals.css';
import { site } from '@/lib/site';

// Fonts allotjades localment (woff2 variables, subconjunt llatí) perquè el
// build no depengui de descarregar-les de Google en temps de compilació.

// Display · caràcter editorial, viu
const display = localFont({
  src: './fonts/BricolageGrotesque.woff2',
  variable: '--font-display',
  display: 'swap',
  weight: '200 800',
});

// Cos · càlid, humà, molt llegible
const body = localFont({
  src: './fonts/PlusJakartaSans.woff2',
  variable: '--font-body',
  display: 'swap',
  weight: '400 700',
});

// Accent manuscrit · l'espurna humana (ús molt puntual)
const caveat = localFont({
  src: './fonts/Caveat.woff2',
  variable: '--font-accent',
  display: 'swap',
  weight: '500 700',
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
