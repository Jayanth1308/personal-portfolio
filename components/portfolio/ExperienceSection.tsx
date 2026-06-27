"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";
import {
  ArchIncidentCard,
  CostVisibilityCard,
  P1IncidentCard,
} from "@/components/dashboard/IncidentCards";
import OpsRunbookStream from "@/components/dashboard/OpsRunbookStream";
import { WORK_EXPERIENCE } from "@/lib/cv-content";

const VISIBLE_STEPS = 5;

type JobStatus = "success" | "in_progress";

function StatusIcon({ status }: { status: JobStatus }) {
  if (status === "in_progress") {
    return (
      <span className="relative flex h-5 w-5 shrink-0 items-center justify-center">
        <span className="absolute h-5 w-5 animate-ping rounded-full bg-dash-cyan/30" />
        <span className="relative h-3 w-3 rounded-full border-2 border-dash-cyan bg-dash-cyan/20" />
      </span>
    );
  }

  return (
    <svg
      viewBox="0 0 16 16"
      className="h-5 w-5 shrink-0 text-dash-green"
      aria-hidden="true"
    >
      <path
        fill="currentColor"
        d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16Zm3.78-9.72a.75.75 0 0 0-1.06-1.06L6.75 9.19 5.28 7.72a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l4-4Z"
      />
    </svg>
  );
}

function StepRow({
  label,
  index,
  reducedMotion,
}: {
  label: string;
  index: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.li
      initial={reducedMotion ? false : { opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, delay: reducedMotion ? 0 : index * 0.04 }}
      className="flex items-start gap-3 border-t border-dash-border/60 px-4 py-2.5 first:border-t-0"
    >
      <svg
        viewBox="0 0 16 16"
        className="mt-0.5 h-4 w-4 shrink-0 text-dash-green"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M8 16A8 8 0 1 1 8 0a8 8 0 0 1 0 16Zm3.78-9.72a.75.75 0 0 0-1.06-1.06L6.75 9.19 5.28 7.72a.75.75 0 0 0-1.06 1.06l2 2a.75.75 0 0 0 1.06 0l4-4Z"
        />
      </svg>
      <span className="text-xs leading-relaxed text-muted sm:text-sm">{label}</span>
    </motion.li>
  );
}

type WorkflowJobProps = {
  id: string;
  title: string;
  subtitle: string;
  status: JobStatus;
  duration: string;
  steps: string[];
  defaultOpen?: boolean;
};

function WorkflowJob({
  id,
  title,
  subtitle,
  status,
  duration,
  steps,
  defaultOpen = false,
}: WorkflowJobProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [expanded, setExpanded] = useState(false);
  const reducedMotion = useReducedMotion() ?? false;
  const hasMore = steps.length > VISIBLE_STEPS;
  const visibleSteps = expanded ? steps : steps.slice(0, VISIBLE_STEPS);

  return (
    <div className="card-panel-hover overflow-hidden rounded-lg border border-dash-border bg-surface-panel transition-shadow duration-200">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={`job-${id}`}
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors duration-200 hover-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-cyan"
      >
        <StatusIcon status={status} />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-sm font-semibold text-heading">{title}</p>
          <p className="font-mono text-[10px] text-muted sm:text-xs">{subtitle}</p>
        </div>
        <span className="hidden font-mono text-[10px] text-muted sm:inline">
          {duration}
        </span>
        <span
          className={`font-mono text-xs text-muted transition-transform ${open ? "rotate-90" : ""}`}
          aria-hidden="true"
        >
          ▸
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`job-${id}`}
            initial={reducedMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.25 }}
            className="overflow-hidden border-t border-dash-border"
          >
            <ul className="bg-surface-deep">
              {visibleSteps.map((step, i) => (
                <StepRow
                  key={step}
                  label={step}
                  index={i}
                  reducedMotion={reducedMotion}
                />
              ))}
            </ul>

            {hasMore && (
              <button
                type="button"
                onClick={() => setExpanded(!expanded)}
                className="w-full cursor-pointer border-t border-dash-border px-4 py-2 font-mono text-[10px] text-dash-cyan transition-colors duration-200 hover-surface hover:text-dash-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-cyan sm:text-xs"
              >
                {expanded
                  ? "▲ Show fewer steps"
                  : `▼ Show ${steps.length - VISIBLE_STEPS} more steps`}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const [devopsRole, associateRole] = WORK_EXPERIENCE;

export default function ExperienceSection() {
  return (
    <AnimatedSection id="experience">
      <SectionHeader
        label="What I&apos;m Proud Of"
        title="Professional Experience"
      />

      <div className="dashboard-panel overflow-hidden">
        <div className="border-b border-dash-border px-4 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            <StatusIcon status="in_progress" />
            <span className="font-mono text-sm font-semibold text-heading">
              career.yml
            </span>
            <span className="rounded border border-dash-border bg-surface-deep px-2 py-0.5 font-mono text-[10px] text-muted">
              workflow run #47
            </span>
          </div>
          <p className="mt-2 font-mono text-[10px] text-muted sm:text-xs">
            Triggered via push to{" "}
            <span className="text-dash-cyan">main</span>
            {" · "}
            <span className="text-dash-green">3 jobs</span>
            {" · "}
            1 in progress, 2 completed
          </p>
        </div>

        <div className="space-y-3 p-4 sm:p-6">
          <div className="overflow-hidden rounded-lg border border-dash-border bg-surface-panel">
            <div className="flex items-center gap-3 border-b border-dash-border px-4 py-3">
              <StatusIcon status="success" />
              <div className="min-w-0 flex-1">
                <p className="font-mono text-sm font-semibold text-heading">
                  production-incidents
                </p>
                <p className="font-mono text-[10px] text-muted sm:text-xs">
                  matrix strategy · 3 incidents resolved
                </p>
              </div>
              <span className="hidden font-mono text-[10px] text-muted sm:inline">
                47m 12s
              </span>
            </div>

            <div className="grid gap-4 p-4 md:grid-cols-2 lg:grid-cols-3">
              <P1IncidentCard
                title="Hardening Alerting for Multi-chain RPC Nodes"
                problem="Frequent false positives and inconsistent notifications from log-based alerts across multiple RPC full nodes (Ethereum, Arbitrum, etc.)."
                action="Standardized alert policies, tuned thresholds per chain, and added health/latency checks for RPC and validator nodes; dockerized supporting services and deployed them on Kubernetes with metrics and logs wired into Grafana and alerting."
                result="Reduced noisy alerts by ~70%, made on-call alerts actionable, and improved signal for real production incidents."
              />
              <ArchIncidentCard
                title="Reducing Blast Radius in Kubernetes Workloads"
                problem="Multi-container pods bundled RPC, sidecars, and supporting services—one failing container could take down an entire node footprint and made rollbacks risky."
                action="Led migration to dedicated single-service deployments, integrated HashiCorp Vault for centralized secrets, and standardized resource allocation per workload."
                result="Improved fault isolation, enabled independent scaling and safer deploys, and strengthened per-service observability."
              />
              <CostVisibilityCard
                title="Making Infra Costs Visible in One Place"
                problem="Hard to see which RPC, validator, and backend workloads were driving overall cloud spend across providers."
                action="Created a customized dashboard aggregating multi-cloud costs by service, environment, and component so the entire infrastructure footprint could be viewed in a single place."
                result="Improved cost visibility across providers and enabled data-driven right-sizing while keeping reliability goals intact."
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <WorkflowJob
              id="devops-engineer"
              title="devops-engineer"
              subtitle={`${devopsRole.role} · ${devopsRole.company} · ${devopsRole.dateRange}`}
              status="in_progress"
              duration="ongoing"
              steps={devopsRole.bullets}
              defaultOpen
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: 0.08, ease: "easeOut" }}
          >
            <WorkflowJob
              id="associate-devops"
              title="associate-devops"
              subtitle={`${associateRole.role} · ${associateRole.company} · ${associateRole.dateRange}`}
              status="success"
              duration="18m 4s"
              steps={associateRole.bullets}
            />
          </motion.div>

          <OpsRunbookStream />
        </div>
      </div>
    </AnimatedSection>
  );
}
