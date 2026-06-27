'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

export default function DashboardPage() {
  const [supabase] = useState<ReturnType<typeof createClient> | null>(() =>
    typeof window === 'undefined' ? null : createClient()
  );
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!supabase) return;
    let mounted = true;

    const client = supabase;

    async function load() {
      setLoading(true);
      const { data, error } = await client.auth.getUser();
      if (!mounted) return;

      if (error || !data.user) {
        setEmail(null);
        setLoading(false);
        router.replace('/auth');
        return;
      }

      setEmail(data.user.email ?? null);
      setLoading(false);
    }

    load();
    return () => {
      mounted = false;
    };
  }, [router, supabase]);

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6 px-4 py-16 sm:px-6">
      <header>
        <h1 className="text-2xl font-semibold text-slate-100">Dashboard</h1>
        <p className="mt-2 text-sm text-slate-300">
          {loading ? 'Loading...' : email ? `Welcome, ${email}` : 'Signing in...'}
        </p>
      </header>

      <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-6">
        <h2 className="text-sm font-semibold text-slate-100">MVP placeholder</h2>
        <p className="mt-2 text-sm text-slate-300">
          This is where your authenticated app content will live. Supabase handles auth + session; next you will add your tables and RLS policies.
        </p>
      </div>
    </div>
  );
}

