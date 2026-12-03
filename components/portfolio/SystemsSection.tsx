import Link from "next/link";
import { CASE_STUDIES, type CaseStudy } from "@/lib/case-studies";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

/** The two case studies with measured outcomes lead; the rest follow in an even grid. */
const FEATURED = ["rpc-alerting", "security-hardening"];

function Status({ item, index }: { item: CaseStudy; index: number }) {
  return (
    <p className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-dash-green">
      {item.status === "In production" ? (
        <span className="live-dot inline-block h-1.5 w-1.5 rounded-full bg-dash-green" />
      ) : null}
      {String(index + 1).padStart(2, "0")} · {item.status}
    </p>
  );
}

function Footer({ item }: { item: CaseStudy }) {
  return (
    <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
      <span className="text-dash-cyan">Read the case study →</span>
      {item.example ? (
        <span className="rounded-full border border-dash-cyan/30 px-2 py-0.5 text-[10px] text-muted">
          code on GitHub
        </span>
      ) : null}
    </p>
  );
}

const cardClass =
  "dashboard-panel card-panel-hover flex h-full cursor-pointer flex-col p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan";

export default function SystemsSection() {
  const featured = FEATURED.map((slug) => CASE_STUDIES.find((c) => c.slug === slug)).filter(
    (c): c is CaseStudy => Boolean(c),
  );
  const rest = CASE_STUDIES.filter((c) => !FEATURED.includes(c.slug));

  return (
    <AnimatedSection id="systems">
      <SectionHeader
        label="Selected work"
        title="Things that shipped."
        description="Production work at Supra. Each card opens the problem, what changed and what is true now. Where it says “code on GitHub”, there is a public, runnable example of the approach."
      />

      <div className="mb-4 grid gap-4 lg:grid-cols-2">
        {featured.map((item, index) => (
          <Link key={item.slug} href={`/work/${item.slug}`} className={`${cardClass} border-l-[3px] border-l-dash-green sm:p-6`}>
            <Status item={item} index={index} />
            <h3 className="font-heading mt-3 text-2xl font-semibold text-heading">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted sm:text-base">{item.summary}</p>
            <dl className="mt-5 grid grid-cols-3 gap-2">
              {item.metrics.map((metric) => (
                <div key={metric.label} className="rounded-md border border-card-border bg-surface-deep px-3 py-2.5">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-muted">{metric.label}</dt>
                  <dd className="mt-1 font-heading text-sm font-semibold text-dash-green-soft sm:text-base">{metric.value}</dd>
                </div>
              ))}
            </dl>
            <Footer item={item} />
          </Link>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {rest.map((item, index) => (
          <Link key={item.slug} href={`/work/${item.slug}`} className={cardClass}>
            <Status item={item} index={index + featured.length} />
            <h3 className="mt-3 font-heading text-lg font-semibold text-heading">{item.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{item.summary}</p>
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
            <Footer item={item} />
          </Link>
        ))}
      </div>
    </AnimatedSection>
  );
}
