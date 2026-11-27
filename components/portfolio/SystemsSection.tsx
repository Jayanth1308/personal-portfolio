import Link from "next/link";
import { CASE_STUDIES } from "@/lib/case-studies";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function SystemsSection() {
  const [featured, ...rest] = CASE_STUDIES;

  return (
    <AnimatedSection id="systems">
      <SectionHeader
        label="Selected work"
        title="Things that shipped."
        description="Each card opens the problem, what changed, and what is true in production. Same facts as the resume."
      />

      {featured ? (
        <Link
          href={`/work/${featured.slug}`}
          className="dashboard-panel card-panel-hover group mb-4 block border-l-[3px] border-l-dash-green p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan sm:p-6"
        >
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-dash-green">
              {indexLabel(0)} · {featured.status}
            </p>
            <p className="font-mono text-xs text-dash-cyan">Read the work →</p>
          </div>
          <h3 className="font-heading mt-3 text-2xl font-semibold text-heading sm:text-3xl">
            {featured.title}
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {featured.summary}
          </p>
          <dl className="mt-5 grid gap-3 sm:grid-cols-3">
            {featured.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-md border border-card-border bg-surface-deep px-3 py-3"
              >
                <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-heading text-lg font-semibold text-dash-green-soft">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </Link>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {rest.map((item, index) => (
          <Link
            key={item.slug}
            href={`/work/${item.slug}`}
            className="dashboard-panel card-panel-hover flex h-full flex-col p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-mono text-[10px] uppercase tracking-wider text-dash-green">
                {indexLabel(index + 1)} · {item.status}
              </p>
              <p className="font-heading text-right text-sm font-semibold text-dash-green-soft">
                {item.metrics[0]?.value}
              </p>
            </div>
            <h3 className="mt-3 font-heading text-lg font-semibold text-heading">
              {item.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {item.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-card-border bg-surface-deep px-2.5 py-1 font-mono text-[10px] text-heading"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-xs text-dash-cyan">Read the work →</p>
          </Link>
        ))}
      </div>
    </AnimatedSection>
  );
}
