"use client";

import { useState } from "react";

export type OutcomeCardProps = {
  label: string;
  title: string;
  result: string;
  detail: string;
};

export function OutcomeCard({
  label,
  title,
  result,
  detail,
}: OutcomeCardProps) {
  const [open, setOpen] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setOpen((value) => !value)}
      aria-expanded={open}
      className="dashboard-panel h-full cursor-pointer border-l-[3px] border-l-dash-cyan p-4 text-left transition-colors duration-200 hover:border-dash-cyan/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
    >
      <p className="font-mono text-[10px] uppercase tracking-wider text-dash-cyan">
        {label}
      </p>
      <p className="mt-2 font-heading text-sm font-semibold text-heading sm:text-base">
        {title}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-heading/90">{result}</p>
      {open && (
        <p className="mt-3 border-t border-dash-border pt-3 text-sm leading-relaxed text-muted">
          {detail}
        </p>
      )}
      <p className="mt-3 font-mono text-[10px] text-muted">
        {open ? "Hide detail" : "Show detail"}
      </p>
    </button>
  );
}
