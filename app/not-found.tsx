import Link from "next/link";
import Navbar from "@/components/portfolio/Navbar";

export default function NotFound() {
  return (
    <div className="page-bg relative min-h-screen text-foreground">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 pb-28 pt-40 sm:px-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-muted">404 · not found</p>
        <h1 className="font-heading mt-3 text-4xl font-semibold tracking-tight text-heading sm:text-5xl">
          This page isn&apos;t in production.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
          The link may be old. The work, the resume, and a way to reach me are one click away.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn-primary">Home</Link>
          <Link href="/#systems" className="btn-secondary">Case studies</Link>
          <Link href="/cv" className="btn-secondary">Resume</Link>
        </div>
      </main>
    </div>
  );
}
