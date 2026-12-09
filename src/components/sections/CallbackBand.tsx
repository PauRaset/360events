'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Arc } from '@/components/ui/Arc';
import { Equalizer } from '@/components/ui/Equalizer';
import { IconPhone } from '@/components/ui/Icons';

type Status = 'idle' | 'loading' | 'success' | 'error';

export function CallbackBand() {
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (phone.trim().length < 6) {
      setError('Introdueix un telèfon vàlid');
      setStatus('error');
      return;
    }
    setError(null);
    setStatus('loading');
    try {
      const res = await fetch('/api/truca', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ telefon: phone }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? 'No s’ha pogut enviar');
      }
      setStatus('success');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Hi ha hagut un problema');
      setStatus('error');
    }
  }

  return (
    <section id="truquem" className="section">
      <div className="container-page">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[32px] bg-blue-wash p-8 shadow-glow sm:p-12"
        >
          <Arc
            className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 opacity-30"
            stroke="rgba(255,255,255,0.8)"
            dash="320 120"
            width={1.5}
            spin
          />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-sky/40 blur-3xl" />

          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2.5 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white backdrop-blur">
                <Equalizer bars={4} className="h-4" barClassName="bg-white" />
                Resposta ràpida
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-[2.6rem]">
                Et truquem nosaltres?
              </h2>
              <p className="mt-3 max-w-md text-white/85">
                Deixa’ns el teu telèfon i et truquem per preparar el teu
                esdeveniment, sense compromís. La trucada la paguem nosaltres.
              </p>
            </div>

            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
                className="flex items-center gap-4 rounded-2xl bg-white/15 p-6 text-white backdrop-blur"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-blue">
                  <IconPhone className="h-6 w-6" />
                </span>
                <p className="text-sm">
                  Rebut! Et trucarem ben aviat al{' '}
                  <strong className="text-white">{phone}</strong>. 🎉
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <div className="flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="callback-phone" className="sr-only">
                    El teu telèfon
                  </label>
                  <div className="relative flex-1">
                    <IconPhone className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" />
                    <input
                      id="callback-phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="El teu telèfon"
                      className="h-14 w-full rounded-full border border-transparent bg-white py-4 pl-12 pr-4 text-ink placeholder:text-ink-soft focus:outline-none focus:ring-4 focus:ring-white/40"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="btn-warm h-14 shrink-0 px-7 text-[1rem] disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === 'loading' ? 'Enviant…' : 'Truqueu-me'}
                  </button>
                </div>
                {status === 'error' && error && (
                  <p className="text-sm font-medium text-white">{error}</p>
                )}
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
