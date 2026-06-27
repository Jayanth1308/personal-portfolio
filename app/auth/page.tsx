'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

function getRedirectTo() {
  // Client-only: used for both email magic-link and OAuth.
  return `${window.location.origin}/auth/callback`;
}

export default function AuthPage() {
  const [supabase] = useState<ReturnType<typeof createClient> | null>(() =>
    typeof window === 'undefined' ? null : createClient()
  );
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleEmailMagicLink() {
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      if (!supabase) {
        setError('Supabase not initialized yet. Please try again in a moment.');
        return;
      }

      if (!email.trim()) {
        setError('Please enter an email address.');
        return;
      }

      const redirectTo = getRedirectTo();
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: {
          // Supabase will email a magic link that returns here.
          emailRedirectTo: redirectTo,
        },
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage("Check your email. If it is correct, you'll receive a sign-in link shortly.");
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to start email sign-in.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleOAuth() {
    setLoading(true);
    setMessage(null);
    setError(null);
    try {
      if (!supabase) {
        setError('Supabase not initialized yet. Please try again in a moment.');
        return;
      }

      const redirectTo = getRedirectTo();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo },
      });

      if (error) {
        setError(error.message);
        setLoading(false);
      }
      // On success Supabase redirects away; no further action needed.
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to start Google sign-in.');
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-16 sm:px-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-100">Sign in</h1>
        <p className="mt-2 text-sm text-slate-300">
          Use either email magic-link or Google. If Google isn’t configured yet, enable it in your Supabase project.
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
        <label className="block text-xs font-mono uppercase tracking-wide text-slate-400">
          Email
        </label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@gmail.com"
          type="email"
          autoComplete="email"
          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-900/50 px-3 py-2 text-sm text-slate-100 outline-none focus:border-sky-500"
        />

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleEmailMagicLink}
            disabled={loading || !supabase}
            className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-slate-950 shadow-sm transition hover:bg-sky-400 disabled:opacity-60"
          >
            {loading ? 'Sending...' : 'Send magic link'}
          </button>

          <button
            type="button"
            onClick={handleGoogleOAuth}
            disabled={loading || !supabase}
            className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 px-5 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-500 hover:text-sky-300 disabled:opacity-60"
          >
            {loading ? 'Redirecting...' : 'Continue with Google'}
          </button>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}
        {message && <p className="mt-4 text-sm text-emerald-300">{message}</p>}
      </div>
    </div>
  );
}

