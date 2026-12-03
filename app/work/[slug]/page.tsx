import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/portfolio/Navbar";
import { CASE_STUDIES, getCaseStudy } from "@/lib/case-studies";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return { title: "Work" };
  return {
    title: `${study.title} — Jayanth G B`,
    description: study.summary,
    alternates: { canonical: `/work/${study.slug}` },
  };
}

function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  const index = CASE_STUDIES.findIndex((item) => item.slug === slug);
  const previous = index > 0 ? CASE_STUDIES[index - 1] : undefined;
  const next = index < CASE_STUDIES.length - 1 ? CASE_STUDIES[index + 1] : undefined;

  return (
    <div className="page-bg relative min-h-screen text-foreground">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 pb-28 pt-28 sm:px-6 sm:pt-32">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/#systems"
            className="font-mono text-xs text-dash-cyan hover:text-dash-green"
          >
            ← All work
          </Link>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            {indexLabel(index)} / {indexLabel(CASE_STUDIES.length - 1)}
          </p>
        </div>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-dash-green">
          {study.status}
        </p>
        <h1 className="font-heading mt-2 text-4xl font-semibold tracking-tight text-heading sm:text-5xl">
          {study.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {study.summary}
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {study.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-card-border bg-surface-deep px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-heading"
            >
              {tag}
            </li>
          ))}
        </ul>

        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
          {study.metrics.map((metric) => (
            <div
              key={metric.label}
              className="dashboard-panel border-t-2 border-t-dash-green px-4 py-5"
            >
              <dd
                className={`font-heading font-semibold tracking-tight text-dash-green-soft ${
                  metric.value.length > 12 ? "text-xl leading-tight" : "text-4xl"
                }`}
              >
                {metric.value}
              </dd>
              <dt className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                {metric.label}
              </dt>
            </div>
          ))}
        </dl>

        <section className="dashboard-panel mt-8 border-l-[3px] border-l-dash-cyan p-5 sm:p-6">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-dash-cyan">
            Problem
          </h2>
          <p className="mt-3 text-base leading-relaxed text-heading sm:text-lg">
            {study.problem}
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Approach
          </h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {study.approach.map((item, step) => (
              <li key={item} className="dashboard-panel p-4">
                <p className="font-mono text-xs text-dash-green">
                  {indexLabel(step)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-heading/90">{item}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            Outcome
          </h2>
          <ul className="mt-4 space-y-2">
            {study.outcomes.map((item) => (
              <li
                key={item}
                className="dashboard-panel flex gap-3 px-4 py-3 text-sm leading-relaxed text-heading/90"
              >
                <span className="mt-0.5 font-mono text-dash-green">+</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            What stayed true
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {study.lessons.map((item) => (
              <li
                key={item}
                className="border-l-[3px] border-l-dash-green bg-surface-deep px-4 py-4 text-sm leading-relaxed text-heading sm:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        {study.example ? (
          <a
            href={study.example.url}
            target="_blank"
            rel="noreferrer"
            className="dashboard-panel card-panel-hover mt-10 flex items-center justify-between gap-4 p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-dash-cyan">
                Public example on GitHub
              </p>
              <p className="mt-1 font-heading text-base font-semibold text-heading">
                {study.example.name}
              </p>
              <p className="mt-1 text-sm text-muted">
                The same pattern as a small, runnable repo. The production code stays private.
              </p>
            </div>
            <span className="font-mono text-xs text-dash-cyan">Open →</span>
          </a>
        ) : null}

        <nav className="mt-12 grid gap-3 border-t border-card-border pt-6 sm:grid-cols-2">
          {previous ? (
            <Link
              href={`/work/${previous.slug}`}
              className="dashboard-panel card-panel-hover p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Previous
              </p>
              <p className="mt-1 font-heading text-base font-semibold text-heading">
                {previous.title}
              </p>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/work/${next.slug}`}
              className="dashboard-panel card-panel-hover p-4 sm:text-right"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                Next
              </p>
              <p className="mt-1 font-heading text-base font-semibold text-heading">
                {next.title}
              </p>
            </Link>
          ) : null}
        </nav>
      </main>
    </div>
  );
}
