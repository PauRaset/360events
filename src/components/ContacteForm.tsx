'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { contacteSchema } from '@/lib/schemas';
import { IconArrowRight } from '@/components/ui/Icons';

type Status = 'idle' | 'loading' | 'success' | 'error';

const inputCls =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-ink placeholder:text-ink-soft transition-colors focus:border-blue focus:outline-none';
const labelCls = 'mb-1.5 block text-sm font-medium text-ink-soft';
const errorCls = 'mt-1 text-xs text-red-500';

export function ContacteForm({ defaultAssumpte = '' }: { defaultAssumpte?: string }) {
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setServerError(null);

    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries());

    const parsed = contacteSchema.safeParse(raw);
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
        className="surface flex flex-col items-center gap-4 p-10 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full border bg-blue-100 text-blue">
          <IconArrowRight className="h-7 w-7" />
        </span>
        <h3 className="font-display text-2xl font-bold text-ink">
          Missatge enviat!
        </h3>
        <p className="max-w-md text-ink-soft">
          Hem rebut el teu missatge, et respondrem aviat. Gràcies per contactar
          amb 360Events! 🎉
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nom" className={labelCls}>
            Nom
          </label>
          <input id="nom" name="nom" className={inputCls} placeholder="El teu nom" />
          {fieldErrors.nom && <p className={errorCls}>{fieldErrors.nom}</p>}
        </div>

        <div>
          <label htmlFor="email" className={labelCls}>
            Correu electrònic
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className={inputCls}
            placeholder="hola@exemple.cat"
          />
          {fieldErrors.email && <p className={errorCls}>{fieldErrors.email}</p>}
        </div>

        <div>
          <label htmlFor="telefon" className={labelCls}>
            Telèfon <span className="text-ink-soft">(opcional)</span>
          </label>
          <input
            id="telefon"
            name="telefon"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={inputCls}
            placeholder="600 000 000"
          />
          {fieldErrors.telefon && (
            <p className={errorCls}>{fieldErrors.telefon}</p>
          )}
        </div>

        <div>
          <label htmlFor="assumpte" className={labelCls}>
            Assumpte
          </label>
          <input
            id="assumpte"
            name="assumpte"
            defaultValue={defaultAssumpte}
            className={inputCls}
            placeholder="En què et podem ajudar?"
          />
          {fieldErrors.assumpte && (
            <p className={errorCls}>{fieldErrors.assumpte}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="missatge" className={labelCls}>
            Missatge
          </label>
          <textarea
            id="missatge"
            name="missatge"
            rows={5}
            className={inputCls}
            placeholder="Explica’ns què tens al cap…"
          />
          {fieldErrors.missatge && (
            <p className={errorCls}>{fieldErrors.missatge}</p>
          )}
        </div>
      </div>

      {status === 'error' && serverError && (
        <p className="mt-5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-600">
          Ups! No hem pogut enviar el missatge ({serverError}). Torna-ho a provar
          o truca’ns directament.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="btn-primary mt-7 w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === 'loading' ? 'Enviant…' : 'Enviar missatge'}
        {status !== 'loading' && <IconArrowRight className="h-4 w-4" />}
      </button>
    </form>
  );
}
