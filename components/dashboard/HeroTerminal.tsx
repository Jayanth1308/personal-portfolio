"use client";

import { useState, type KeyboardEvent } from "react";
import { HERO_FLEET } from "@/lib/cv-content";

type OutLine = string | { href: string; label: string };

function runHeroCommand(raw: string): OutLine[] {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return [];
  if (cmd === "help") return ["work   resume   yaml   terraform   test"];
  if (cmd === "work") return [{ href: "/#systems", label: "Jump to the case studies" }];
  if (cmd === "resume" || cmd === "cv") return [{ href: "/cv", label: "Open the resume" }];
  if (cmd === "yaml" || cmd === "k8s") return [{ href: "/play#yaml", label: "Open the YAML generator" }];
  if (cmd === "terraform" || cmd === "tf") return [{ href: "/play#terraform", label: "Open the Terraform generator" }];
  if (cmd === "test" || cmd === "alert") return [{ href: "/play#test", label: "Open the alert check" }];
  return ["Type help to see the commands."];
}

/** The hero's right column: the fleet at a glance, plus a small command line. */
export default function HeroTerminal() {
  const [draft, setDraft] = useState("");
  const [entries, setEntries] = useState<{ input: string; output: OutLine[] }[]>([]);

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Enter") return;
    event.preventDefault();
    const command = draft.trim();
    setDraft("");
    if (!command) return;
    if (command.toLowerCase() === "clear") {
      setEntries([]);
      return;
    }
    setEntries((current) => [...current.slice(-2), { input: command, output: runHeroCommand(command) }]);
  }

  return (
    <div className="overflow-hidden rounded-lg border border-card-border bg-surface-deep font-mono text-sm">
      <div className="flex items-center justify-between gap-3 border-b border-card-border px-4 py-2.5">
        <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted">
          <span className="live-dot inline-block h-1.5 w-1.5 rounded-full bg-dash-green" />
          Fleet I run · in production
        </span>
        <span className="hidden text-[10px] text-muted sm:inline">type help</span>
      </div>

      <dl className="grid grid-cols-2 border-b border-card-border">
        {HERO_FLEET.headline.map((stat, i) => (
          <div
            key={stat.label}
            className={`px-4 py-4 ${i % 2 === 0 ? "border-r border-card-border" : ""} ${i < 2 ? "border-b border-card-border" : ""}`}
          >
            <dd className="whitespace-nowrap font-heading text-2xl font-semibold text-dash-green-soft sm:text-3xl">
              {stat.value}
            </dd>
            <dt className="mt-1 text-[10px] uppercase tracking-wider text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>

      <div className="space-y-3 p-4">
        <dl className="space-y-2">
          {HERO_FLEET.rows.map((row) => (
            <div key={row.key} className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-3 text-xs leading-relaxed">
              <dt className="text-dash-cyan/80">{row.key}</dt>
              <dd className="text-heading/90">{row.value}</dd>
            </div>
          ))}
        </dl>

        {entries.map((entry, index) => (
          <div key={`${entry.input}-${index}`} className="text-xs">
            <p className="text-dash-cyan">
              <span className="text-dash-green">&gt;</span> {entry.input}
            </p>
            {entry.output.map((line) =>
              typeof line === "string" ? (
                <p key={line} className="mt-1 text-heading/90">
                  {line}
                </p>
              ) : (
                <p key={line.href} className="mt-1">
                  <a className="term-link" href={line.href}>
                    {line.label}
                  </a>
                </p>
              ),
            )}
          </div>
        ))}

        <label className="hidden items-center gap-2 border-t border-card-border pt-3 text-xs text-dash-cyan sm:flex">
          <span className="text-dash-green">&gt;</span>
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={onKeyDown}
            placeholder="help"
            aria-label="Command line. Type help, work, resume, yaml, terraform, or test."
            autoComplete="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-heading outline-none placeholder:text-muted/60"
          />
        </label>
      </div>
    </div>
  );
}
