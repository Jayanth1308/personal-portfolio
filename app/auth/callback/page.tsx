'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AuthCallbackPage() {
  const [supabase] = useState<ReturnType<typeof createClient> | null>(() =>
    typeof window === 'undefined' ? null : createClient()
  );
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'error'>('loading');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        setError(null);
        setStatus('loading');

        if (!supabase) return;

        const client = supabase;
        // Supabase client will parse tokens from the callback URL automatically.
        const { data, error } = await client.auth.getUser();
        if (error) throw error;

        if (!cancelled && data.user) {
          router.replace('/account');
          return;
        }

        if (!cancelled) {
          setStatus('error');
          setError('No active session found. Please try signing in again.');
        }
      } catch (e) {
        if (cancelled) return;
        setStatus('error');
        setError(e instanceof Error ? e.message : 'Failed to complete sign-in.');
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, [router, supabase]);

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-16 sm:px-6">
      <h1 className="text-2xl font-semibold text-slate-100">Completing sign-in...</h1>
      {status === 'error' && (
        <p className="text-sm text-red-400">
          {error ?? 'Something went wrong.'}
        </p>
      )}
      {status !== 'error' && <p className="text-sm text-slate-300">Please wait a moment.</p>}
    </div>
  );
}

