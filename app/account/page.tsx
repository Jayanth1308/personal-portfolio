'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function AccountPage() {
  const [supabase] = useState<ReturnType<typeof createClient> | null>(() =>
    typeof window === 'undefined' ? null : createClient()
  );
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    if (!supabase) return;

    const client = supabase;
    let mounted = true;

    async function loadUser() {
      setLoading(true);
      const { data, error } = await client.auth.getUser();
      if (!mounted) return;

      if (error) {
        setEmail(null);
        setLoading(false);
        return;
      }

      setEmail(data.user?.email ?? null);
      setLoading(false);
    }

    const { data: { subscription } } = client.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        setEmail(session?.user?.email ?? null);
      }
    );

    loadUser();

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  async function handleSignOut() {
    if (!supabase) return;
    setSigningOut(true);
    await supabase.auth.signOut();
    router.replace('/auth');
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6 px-4 py-16 sm:px-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-100">Account</h1>
        <p className="mt-2 text-sm text-slate-300">
          {loading ? 'Checking session...' : email ? `Signed in as ${email}` : 'Not signed in'}
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
        {loading ? (
          <p className="text-sm text-slate-300">Loading...</p>
        ) : email ? (
          <>
            <div className="text-sm text-slate-300">
              You are authenticated. You can now access your app pages.
            </div>

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => router.replace('/dashboard')}
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/50 px-5 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-500 hover:text-sky-300"
              >
                Go to dashboard
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-slate-950 shadow-sm transition hover:bg-sky-400 disabled:opacity-60"
              >
                {signingOut ? 'Signing out...' : 'Sign out'}
              </button>
            </div>
          </>
        ) : (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-slate-300">
              Sign in first to access your dashboard.
            </p>
            <button
              type="button"
              onClick={() => router.replace('/auth')}
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-5 py-2 text-sm font-medium text-slate-950 shadow-sm transition hover:bg-sky-400"
            >
              Go to sign in
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

