import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { SignaturaForm } from '@/components/SignaturaForm';
import { formatEuros, formatData } from '@/lib/format';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'El teu pressupost',
  robots: { index: false, follow: false },
};

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-ink/10 py-2 sm:flex-row sm:justify-between">
      <span className="text-sm text-ink-soft">{label}</span>
      <span className="text-sm font-medium text-ink sm:text-right">{value}</span>
    </div>
  );
}

export default async function PressupostPublicPage({
  params,
}: {
  params: { token: string };
}) {
  const p = await prisma.pressupost.findUnique({
    where: { token: params.token },
    include: { artista: true },
  });
  if (!p) notFound();

  const noDisponible = p.estat === 'ESBORRANY' || p.estat === 'CANCELLAT';

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-glow" />
      <div className="container-page relative max-w-3xl pb-24 pt-32">
        <p className="text-sm font-semibold text-blue">Pressupost · {p.codi}</p>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
          Contracte de prestació de serveis
        </h1>

        {noDisponible ? (
          <p className="mt-8 surface p-6 text-ink-soft">
            Aquest pressupost no està disponible. Contacta amb nosaltres a{' '}
            {site.contact.email}.
          </p>
        ) : (
          <>
            {/* Document */}
            <div className="mt-8 surface p-6 sm:p-8">
              <Row label="Client" value={p.clientNom} />
              <Row label="Correu" value={p.clientEmail} />
              {p.artista && <Row label="Artista / servei" value={p.artista.nom} />}
              {p.tipusEvent && <Row label="Tipus d’esdeveniment" value={p.tipusEvent} />}
              <Row
                label="Data"
                value={`${formatData(p.dataEvent)}${p.horaInici ? ` · ${p.horaInici}` : ''}`}
              />
              {p.ubicacio && <Row label="Ubicació" value={p.ubicacio} />}

              <div className="mt-4">
                <p className="text-sm text-ink-soft">Concepte</p>
                <p className="mt-1 whitespace-pre-wrap text-ink">{p.concepte}</p>
              </div>

              {p.condicions && (
                <div className="mt-4">
                  <p className="text-sm text-ink-soft">Condicions</p>
                  <p className="mt-1 whitespace-pre-wrap text-sm text-ink-soft">{p.condicions}</p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between rounded-2xl bg-blue-100 p-5">
                <span className="text-sm uppercase tracking-wide text-ink-soft">Import total</span>
                <span className="font-display text-2xl font-extrabold text-ink">
                  {formatEuros(p.importCentims)}
                </span>
              </div>
            </div>

            {/* Accions segons estat */}
            {p.estat === 'ENVIAT' && (
              <div className="mt-8">
                <SignaturaForm token={p.token} />
                <a
                  href={`/api/pressupost/${p.token}/pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block text-sm font-medium text-blue hover:text-ink"
                >
                  Descarregar en PDF
                </a>
              </div>
            )}

            {p.estat === 'SIGNAT' && (
              <div className="mt-8 surface p-6 sm:p-8 text-center">
                <h2 className="font-display text-2xl font-bold text-emerald-600">
                  Contracte signat ✓
                </h2>
                <p className="mx-auto mt-3 max-w-md text-ink-soft">
                  Gràcies, {p.signatNom}. Hem registrat la teva acceptació el{' '}
                  {p.signatData ? formatData(p.signatData) : ''}. La data queda
                  reservada. T’enviarem els següents passos per correu.
                </p>
                <a
                  href={`/api/pressupost/${p.token}/pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-6"
                >
                  Descarregar contracte (PDF)
                </a>
              </div>
            )}

            {p.estat === 'REBUTJAT' && (
              <p className="mt-8 surface p-6 text-ink-soft">
                Has rebutjat aquest pressupost. Si ha estat un error o vols una
                nova proposta, escriu-nos a {site.contact.email}.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
