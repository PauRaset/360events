/**
 * FORCE_WEDDING provisional: mentre no hi hagi el domini 360wedding.cat,
 * el preview d'aquesta branca a Vercel ha de servir el lloc de boda. Ho
 * decidim en temps de build segons la branca del desplegament
 * (VERCEL_GIT_COMMIT_REF, que Vercel posa sola), o bé si s'ha definit
 * FORCE_WEDDING. A producció (main) no s'activa mai.
 */
const WEDDING_PREVIEW_BRANCH = 'claude/gifted-ptolemy-tgho12';
const forceWedding =
  process.env.FORCE_WEDDING === 'true' ||
  process.env.VERCEL_GIT_COMMIT_REF === WEDDING_PREVIEW_BRANCH;

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  env: {
    // S'inlinea al bundle (middleware inclòs) en temps de build.
    FORCE_WEDDING_BUILD: forceWedding ? 'true' : '',
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
