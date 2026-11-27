import { NOW_ITEMS } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";

export default function NowSection() {
  return (
    <AnimatedSection id="now">
      <div className="card-panel overflow-hidden rounded-xl border border-card-border bg-surface-panel">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-dash-border px-5 py-3">
          <h2 className="font-heading text-lg font-semibold text-heading">
            Currently
          </h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            In production
          </p>
        </div>
        <ul className="divide-y divide-dash-border/70">
          {NOW_ITEMS.map((item) => (
            <li
              key={item}
              className="flex gap-3 px-5 py-3 text-sm leading-relaxed text-heading/85"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dash-green" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  );
}
