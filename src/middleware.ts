import NextAuth from 'next-auth';
import { NextResponse } from 'next/server';
import { authConfig } from './auth.config';

// El middleware usa la config Edge-safe (sense el provider Credentials).
const { auth } = NextAuth(authConfig);

/**
 * Multi-domini: 360wedding.cat (i wedding.localhost en local) es serveix
 * reescrivint les rutes cap a /wedding/*. L'admin (/panell) i l'API queden
 * compartits entre els dos dominis. La resta de rutes passen pel gate d'auth
 * d'Auth.js tal com abans.
 *
 * FORCE_WEDDING=true força el mode boda per a tot el desplegament (p. ex. a
 * l'URL de preview de Vercel d'aquesta branca), mentre no hi hagi el domini.
 */
export default auth((req) => {
  const { nextUrl } = req;
  const host = req.headers.get('host') ?? '';
  const isWedding =
    process.env.FORCE_WEDDING_BUILD === 'true' ||
    process.env.FORCE_WEDDING === 'true' ||
    host.includes('360wedding') ||
    host.startsWith('wedding.localhost');

  if (
    isWedding &&
    !nextUrl.pathname.startsWith('/wedding') &&
    !nextUrl.pathname.startsWith('/panell') &&
    !nextUrl.pathname.startsWith('/api')
  ) {
    const url = nextUrl.clone();
    url.pathname =
      nextUrl.pathname === '/' ? '/wedding' : `/wedding${nextUrl.pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
});

export const config = {
  // Totes les rutes excepte estàtics i fitxers amb extensió.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};
