"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

type LogLevel = "INFO" | "WARN" | "OK";

type LogLine = {
  level: LogLevel;
  msg: string;
};

const LOG_POOL: LogLine[] = [
  { level: "OK", msg: "SLO burn rate within budget — rpc-latency" },
  { level: "INFO", msg: "terraform plan — infrastructure drift: none" },
  { level: "INFO", msg: "ansible playbook — config sync complete" },
  { level: "OK", msg: "rolling deploy finished — 0 failed pods" },
  { level: "WARN", msg: "alert noise reduced after threshold tuning" },
  { level: "INFO", msg: "prometheus scrape targets — all exporters UP" },
  { level: "OK", msg: "on-call ack — incident triage started" },
  { level: "INFO", msg: "grafana dashboard — SLO panel refreshed" },
  { level: "OK", msg: "P1 resolved — root cause documented in runbook" },
  { level: "INFO", msg: "jenkins pipeline — deploy stage passed" },
  { level: "WARN", msg: "capacity review — right-sizing recommendations queued" },
  { level: "OK", msg: "post-incident review — action items assigned" },
];

const LEVEL_STYLES: Record<LogLevel, string> = {
  INFO: "text-dash-cyan",
  OK: "text-dash-green",
  WARN: "text-amber-400",
};

export default function OpsRunbookStream() {
  const reducedMotion = useReducedMotion() ?? false;
  const [lines, setLines] = useState<LogLine[]>(LOG_POOL.slice(0, 6));
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idxRef = useRef(6);

  useEffect(() => {
    if (reducedMotion || paused) return;

    const id = setInterval(() => {
      const next = LOG_POOL[idxRef.current % LOG_POOL.length];
      idxRef.current += 1;
      setLines((prev) => [...prev.slice(-12), next]);
    }, 2000);

    return () => clearInterval(id);
  }, [reducedMotion, paused]);

  useEffect(() => {
    if (paused || !scrollRef.current) return;
    scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [lines, paused]);

  return (
    <div className="mt-8 overflow-hidden rounded-lg border border-card-border bg-surface-deep">
      <div className="flex items-center justify-between border-b border-card-border px-4 py-2">
        <span className="font-mono text-xs text-dash-cyan">on-call / runbook-events</span>
        <span className="font-mono text-[10px] text-muted">
          {paused ? "⏸ paused" : "● illustrative"}
        </span>
      </div>
      <div
        ref={scrollRef}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="h-48 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed sm:text-xs"
      >
        {lines.map((line, i) => (
          <p key={`${i}-${line.msg}`} className="mb-1">
            <span className="text-muted">
              {new Date().toISOString().slice(11, 19)}
            </span>{" "}
            <span className={LEVEL_STYLES[line.level]}>[{line.level}]</span>{" "}
            <span className="text-heading/80">{line.msg}</span>
          </p>
        ))}
      </div>
    </div>
  );
}
