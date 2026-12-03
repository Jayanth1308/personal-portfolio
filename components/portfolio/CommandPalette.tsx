"use client";

import { useEffect, useMemo, useState } from "react";

const COMMANDS = [
  { label: "Experience", href: "/#experience", hint: "Roles" },
  { label: "Work", href: "/#systems", hint: "Case studies" },
  { label: "Hire me", href: "/#services", hint: "Contract and freelance" },
  { label: "Play", href: "/play", hint: "Canvas, YAML, Terraform, alert" },
  { label: "YAML", href: "/play#yaml", hint: "Kubernetes manifest" },
  { label: "Terraform", href: "/play#terraform", hint: "HCL for the same workload" },
  { label: "Alert test", href: "/play#test", hint: "Would this sample page?" },
  { label: "Contact", href: "/#contact", hint: "Book a call" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const matches = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return COMMANDS;
    return COMMANDS.filter(
      (command) =>
        command.label.toLowerCase().includes(needle) ||
        command.hint.toLowerCase().includes(needle),
    );
  }, [query]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
        setQuery("");
        setActive(0);
      } else if (event.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-20 right-4 z-40 cursor-pointer rounded-full border border-card-border bg-surface-panel px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted shadow-lg transition-colors duration-200 hover:border-dash-cyan hover:text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
      >
        ⌘K
      </button>
    );
  }

  function go(href: string) {
    setOpen(false);
    window.location.assign(href);
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-black/60 px-4 pt-24" role="presentation" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Jump to a section"
        className="w-full max-w-lg overflow-hidden rounded-xl border border-card-border bg-surface-panel shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActive(0);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((current) => Math.min(matches.length - 1, current + 1));
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((current) => Math.max(0, current - 1));
            } else if (event.key === "Enter") {
              event.preventDefault();
              const pick = matches[active];
              if (pick) go(pick.href);
            }
          }}
          placeholder="Jump to play, systems, contact…"
          aria-label="Filter sections"
          className="w-full border-b border-card-border bg-transparent px-4 py-3 font-mono text-sm text-heading outline-none"
        />
        <ul className="max-h-80 overflow-y-auto p-2">
          {matches.length === 0 ? (
            <li className="px-3 py-2 text-sm text-muted">Nothing matches.</li>
          ) : (
            matches.map((command, index) => (
              <li key={command.href}>
                <a
                  href={command.href}
                  onClick={() => setOpen(false)}
                  className={`flex cursor-pointer items-baseline justify-between gap-3 rounded-md px-3 py-2 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                    index === active ? "bg-dash-cyan/10 text-heading" : "text-muted hover:text-heading"
                  }`}
                >
                  <span className="font-heading text-sm font-semibold">{command.label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em]">{command.hint}</span>
                </a>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
