"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useState } from "react";

type P1CardProps = {
  title: string;
  problem: string;
  action: string;
  result: string;
};

export function P1IncidentCard({ title, problem, action, result }: P1CardProps) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="dashboard-panel border-l-[5px] border-l-red-500 p-4 transition-shadow hover:shadow-[0_0_28px_rgba(239,68,68,0.15)]"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="rounded border border-red-500/40 bg-red-500/10 px-2 py-0.5 font-mono text-[10px] text-red-400">
          [P1 INCIDENT]
        </span>
        <span className="font-mono text-[10px] text-dash-green">RESOLVED ✓</span>
      </div>

      <p className="font-mono text-sm font-semibold text-heading">{title}</p>

      <p className="mt-3 font-mono text-[10px] text-muted sm:text-xs">
        <span className="text-red-400">14:02</span> Alert{" "}
        <span className="text-dash-cyan">→</span>{" "}
        <span className="text-amber-400">14:08</span> Ack{" "}
        <span className="text-dash-cyan">→</span>{" "}
        <span className="text-dash-green">14:47</span> Resolved
      </p>

      <div className="mt-3 flex items-center gap-1">
        {["Alert", "Ack", "Resolved"].map((step, i) => (
          <div key={step} className="flex flex-1 items-center">
            <div className="flex flex-col items-center">
              <div className="h-2 w-2 rounded-full bg-dash-green" />
              <span className="mt-1 font-mono text-[8px] text-muted">{step}</span>
            </div>
            {i < 2 && <div className="mx-1 h-px flex-1 bg-dash-green/50" />}
          </div>
        ))}
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-2 border-t border-card-border pt-3 font-mono text-xs text-muted">
              <p>
                <span className="text-red-400">Problem:</span> {problem}
              </p>
              <p>
                <span className="text-dash-cyan">Action:</span> {action}
              </p>
              <p>
                <span className="text-dash-green">Result:</span> {result}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

type ArchCardProps = {
  title: string;
  problem: string;
  action: string;
  result: string;
};

export function ArchIncidentCard({
  title,
  problem,
  action,
  result,
}: ArchCardProps) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="dashboard-panel border-l-[5px] border-l-amber-500 p-4 transition-shadow hover:shadow-[0_0_28px_rgba(245,158,11,0.15)]"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="rounded border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-400">
          [P2 / ARCH]
        </span>
        <span className="font-mono text-[10px] text-dash-green">SHIPPED ✓</span>
      </div>

      <p className="font-mono text-sm font-semibold text-heading">{title}</p>

      <div className="mt-3 flex items-center gap-3">
        <div className="flex-1">
          <p className="mb-1.5 font-mono text-[10px] text-muted">Before</p>
          <div className="rounded border border-amber-500/30 bg-amber-500/5 p-2">
            <p className="font-mono text-[9px] text-amber-400/80">shared-pod</p>
            <div className="mt-1.5 space-y-1">
              {["rpc", "sidecar", "metrics", "cache"].map((svc) => (
                <div
                  key={svc}
                  className="rounded bg-amber-500/20 px-1.5 py-0.5 font-mono text-[8px] text-amber-300/90"
                >
                  {svc}
                </div>
              ))}
            </div>
          </div>
        </div>

        <span className="text-amber-400">→</span>

        <div className="flex-1">
          <p className="mb-1.5 font-mono text-[10px] text-muted">After</p>
          <div className="grid grid-cols-2 gap-1">
            {["rpc", "sidecar", "metrics", "cache"].map((svc) => (
              <div
                key={svc}
                className="rounded border border-dash-green/30 bg-dash-green/10 px-1 py-1 text-center font-mono text-[8px] text-dash-green"
              >
                {svc}
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-2 font-mono text-[10px] text-muted">
        <span className="text-amber-400">Blast radius</span>{" "}
        <span className="text-dash-cyan">→</span>{" "}
        <span className="text-dash-green">isolated per service</span>
      </p>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-2 border-t border-card-border pt-3 font-mono text-xs text-muted">
              <p>
                <span className="text-red-400">Problem:</span> {problem}
              </p>
              <p>
                <span className="text-dash-cyan">Action:</span> {action}
              </p>
              <p>
                <span className="text-dash-green">Result:</span> {result}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

type CostVisibilityCardProps = {
  title: string;
  problem: string;
  action: string;
  result: string;
};

export function CostVisibilityCard({
  title,
  problem,
  action,
  result,
}: CostVisibilityCardProps) {
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      onMouseEnter={() => setExpanded(true)}
      onMouseLeave={() => setExpanded(false)}
      className="dashboard-panel border-l-[5px] border-l-dash-cyan p-4 transition-shadow hover:shadow-[0_0_28px_rgba(0,180,216,0.15)]"
    >
      <div className="mb-2 flex items-start justify-between gap-2">
        <span className="rounded border border-dash-cyan/40 bg-dash-cyan/10 px-2 py-0.5 font-mono text-[10px] text-dash-cyan">
          [COST VISIBILITY]
        </span>
        <span className="font-mono text-[10px] text-dash-green">SHIPPED ✓</span>
      </div>

      <p className="font-mono text-sm font-semibold text-heading">{title}</p>

      <div className="mt-3 flex items-center gap-3">
        <div className="flex-1">
          <p className="mb-1.5 font-mono text-[10px] text-muted">Before</p>
          <div className="space-y-1.5 rounded border border-card-border bg-surface-deep p-2">
            {["GCP console", "DO billing", "Bare metal"].map((src) => (
              <div
                key={src}
                className="rounded bg-card-border/40 px-2 py-1 font-mono text-[8px] text-muted"
              >
                {src}
              </div>
            ))}
          </div>
        </div>

        <span className="text-dash-cyan">→</span>

        <div className="flex-1">
          <p className="mb-1.5 font-mono text-[10px] text-muted">After</p>
          <div className="rounded border border-dash-green/30 bg-dash-green/10 p-2">
            <p className="font-mono text-[9px] text-dash-green">unified dashboard</p>
            <p className="mt-1 font-mono text-[8px] text-muted">
              by service · env · component
            </p>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="mt-4 space-y-2 border-t border-card-border pt-3 font-mono text-xs text-muted">
              <p>
                <span className="text-red-400">Problem:</span> {problem}
              </p>
              <p>
                <span className="text-dash-cyan">Action:</span> {action}
              </p>
              <p>
                <span className="text-dash-green">Result:</span> {result}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
