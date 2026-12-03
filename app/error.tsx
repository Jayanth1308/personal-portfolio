"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Surfaces in the browser console and in Vercel logs for server-rendered errors.
    console.error("Page error", error.digest ?? "", error);
  }, [error]);

  return (
    <main className="page-bg mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-4 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">500 · something broke</p>
      <h1 className="font-heading mt-3 text-4xl font-semibold tracking-tight text-heading">
        This page failed to render.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
        Try again. The resume and contact details are still one click away.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" onClick={reset} className="btn-primary">
          Try again
        </button>
        <Link href="/cv" className="btn-secondary">Resume</Link>
        <Link href="/#contact" className="btn-secondary">Contact</Link>
      </div>
    </main>
  );
}
