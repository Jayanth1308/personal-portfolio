"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";
import { OutcomeCard } from "@/components/dashboard/IncidentCards";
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
      className="flex items-start gap-3 border-t border-dash-border/60 px-4 py-2.5 font-mono text-xs leading-relaxed text-heading/80 first:border-t-0 sm:text-sm"
    >
      <span className="text-dash-green" aria-hidden="true">
        +
      </span>
      <span>
        {label}
      </span>
    </motion.li>
  );
}

type WorkflowJobProps = {
  id: string;
  title: string;
  subtitle: string;
  status: JobStatus;
  steps: string[];
  defaultOpen?: boolean;
};

function WorkflowJob({
  id,
  title,
  subtitle,
  status,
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
        className="flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors duration-200 hover-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent-cyan"
      >
        <span className="mt-1 font-mono text-dash-green" aria-hidden="true">
          *
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-mono text-xs text-dash-cyan sm:text-sm">
            {status === "in_progress" ? "head → main" : "prev"}
            <span className="text-muted">
              {" "}
              · {status === "in_progress" ? "current" : "shipped"}
            </span>
          </p>
          <p className="mt-1 font-heading text-sm font-semibold text-heading sm:text-base">
            feat: {title}
          </p>
          <p className="mt-0.5 font-mono text-[10px] text-muted sm:text-xs">
            {subtitle}
          </p>
        </div>
        <StatusIcon status={status} />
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
                  ? "Show fewer"
                  : `Show ${steps.length - VISIBLE_STEPS} more`}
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
        label="git log"
        title="From associate to owning production."
        description="Two roles at Supra. Each line is work that shipped, written the way a commit describes a change."
      />

      <div className="space-y-8">
        <div>
          <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            Selected outcomes
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <OutcomeCard
                label="Reliability"
                title="Multi-chain RPC alerting"
                result="About 70% less noisy on-call alerts across Ethereum and Arbitrum."
                detail="Standardized alert policies, per-chain thresholds, and health checks so pages point at real incidents."
              />
              <OutcomeCard
                label="Platform"
                title="Smaller blast radius"
                result="One service per deployment, so a failure stays in that workload."
                detail="Moved off shared multi-container pods and centralized secrets. Rollbacks and scaling are per service."
              />
              <OutcomeCard
                label="FinOps"
                title="AI-assisted cost view"
                result="AI-assisted cost tracking for the whole infrastructure."
                detail="Costs by service and environment, so right-sizing starts from one view instead of a billing console at a time."
              />
          </div>
        </div>

        <div className="space-y-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <WorkflowJob
              id="devops-engineer"
              title={devopsRole.role}
              subtitle={`${devopsRole.company} · ${devopsRole.dateRange}`}
              status="in_progress"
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
              title={associateRole.role}
              subtitle={`${associateRole.company} · ${associateRole.dateRange}`}
              status="success"
              steps={associateRole.bullets}
            />
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
}
