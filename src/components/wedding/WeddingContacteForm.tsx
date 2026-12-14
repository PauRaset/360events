'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { contacteSchema } from '@/lib/schemas';

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputCls =
  'w-full rounded-xl border border-graphite/15 bg-ivory px-4 py-3 text-graphite placeholder:text-graphite-mute transition-colors focus:border-champagne focus:outline-none focus:ring-1 focus:ring-champagne/40';
const labelCls =
  'mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-graphite-soft';
const errorCls = 'mt-1 text-xs text-red-500';

export function WeddingContacteForm({
  defaultAssumpte = '',
  guided = false,
}: {
  defaultAssumpte?: string;
  /** Mode pressupost: afegeix camps de data, convidats i lloc. */
  guided?: boolean;
}) {
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setServerError(null);

    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries()) as Record<string, string>;

    // En mode pressupost, componem els detalls del casament dins del missatge.
    let missatge = raw.missatge ?? '';
    if (guided) {
      const detalls = [
        raw.data ? `Data prevista: ${raw.data}` : '',
        raw.convidats ? `Convidats aprox.: ${raw.convidats}` : '',
        raw.lloc ? `Lloc / població: ${raw.lloc}` : '',
      ]
        .filter(Boolean)
        .join('\n');
      missatge = [detalls, missatge].filter(Boolean).join('\n\n');
    }

    const payload = {
      nom: raw.nom,
      email: raw.email,
      telefon: raw.telefon ?? '',
      assumpte: raw.assumpte || defaultAssumpte,
      missatge,
    };

    const parsed = contacteSchema.safeParse(payload);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === 'string' && !errs[key]) errs[key] = issue.message;
      }
      setFieldErrors(errs);
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('/api/contacte', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? 'Error desconegut');
      }
      setStatus('success');
    } catch (err) {
      setServerError(
        err instanceof Error ? err.message : 'Hi ha hagut un problema',
      );
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-3xl border border-champagne/25 bg-ivory p-10 text-center shadow-veil-soft"
      >
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-champagne-wash font-serif text-2xl text-graphite">
          ✓
        </span>
        <h3 className="mt-5 font-serif text-2xl font-semibold text-graphite">
          Missatge enviat
        </h3>
        <p className="mx-auto mt-3 max-w-md text-graphite-soft">
          Gràcies per pensar en nosaltres per al vostre gran dia. Us
          respondrem ben aviat amb una proposta a mida.
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-linen bg-ivory p-6 shadow-veil-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="w-nom" className={labelCls}>
            Nom
          </label>
          <input id="w-nom" name="nom" className={inputCls} placeholder="El vostre nom" />
          {fieldErrors.nom && <p className={errorCls}>{fieldErrors.nom}</p>}
        </div>

        <div>
          <label htmlFor="w-email" className={labelCls}>
            Correu electrònic
          </label>
          <input
            id="w-email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputCls}
            placeholder="hola@exemple.cat"
          />
          {fieldErrors.email && <p className={errorCls}>{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="w-telefon" className={labelCls}>
            Telèfon <span className="normal-case text-graphite-mute">(opcional)</span>
          </label>
          <input
            id="w-telefon"
            name="telefon"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={inputCls}
            placeholder="600 000 000"
          />
        </div>

        {guided ? (
          <div>
            <label htmlFor="w-data" className={labelCls}>
              Data prevista <span className="normal-case text-graphite-mute">(opcional)</span>
            </label>
            <input id="w-data" name="data" className={inputCls} placeholder="p. ex. juny 2027" />
          </div>
        ) : (
          <div>
            <label htmlFor="w-assumpte" className={labelCls}>
              Assumpte
            </label>
            <input
              id="w-assumpte"
              name="assumpte"
              defaultValue={defaultAssumpte}
              className={inputCls}
              placeholder="En què us podem ajudar?"
            />
          </div>
        )}

        {guided && (
          <>
            <div>
              <label htmlFor="w-convidats" className={labelCls}>
                Convidats aprox. <span className="normal-case text-graphite-mute">(opcional)</span>
              </label>
              <input id="w-convidats" name="convidats" className={inputCls} placeholder="p. ex. 120" />
            </div>
            <div>
              <label htmlFor="w-lloc" className={labelCls}>
                Lloc / població <span className="normal-case text-graphite-mute">(opcional)</span>
              </label>
              <input id="w-lloc" name="lloc" className={inputCls} placeholder="p. ex. Masia a Girona" />
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label htmlFor="w-missatge" className={labelCls}>
            {guided ? 'Expliqueu-nos la vostra idea' : 'Missatge'}
          </label>
          <textarea
            id="w-missatge"
            name="missatge"
            rows={5}
            className={inputCls}
            placeholder={
              guided
                ? 'Com imagineu la música del vostre dia, l’estil de la celebració…'
                : 'Explica’ns què tens al cap…'
            }
          />
          {fieldErrors.missatge && (
            <p className={errorCls}>{fieldErrors.missatge}</p>
          )}
        </div>
      </div>

      {status === 'error' && serverError && (
        <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-600">
          No hem pogut enviar el missatge ({serverError}). Torna-ho a provar o
          truca’ns directament.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="mt-7 inline-flex w-full items-center justify-center rounded-full bg-graphite px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.12em] text-ivory transition-all duration-300 hover:bg-graphite-soft disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'loading' ? 'Enviant…' : guided ? 'Demanar pressupost' : 'Enviar missatge'}
      </button>
    </form>
  );
}
