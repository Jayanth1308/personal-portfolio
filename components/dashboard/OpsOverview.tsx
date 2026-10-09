"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/portfolio/AnimatedSection";
import SectionHeader from "@/components/portfolio/SectionHeader";

const PLATFORM_SCOPE = [
  { label: "Validator nodes", value: "100+", detail: "multi-cloud & bare metal" },
  { label: "RPC endpoints", value: "50+", detail: "HA + load balanced" },
  { label: "Uptime target", value: "95–99%", detail: "production SLOs" },
  { label: "Environments", value: "3 clouds", detail: "GCP · DO · Latitude.sh" },
];

const OBSERVABILITY = [
  { tool: "Grafana", practice: "SLO dashboards & AI-assisted FinOps" },
  { tool: "Prometheus", practice: "metrics, exporters, alerting rules" },
  { tool: "Loki", practice: "centralized log search & correlation" },
  { tool: "Alertmanager", practice: "routing, silencing, on-call signal" },
  { tool: "Runbooks", practice: "P1/P2 response & post-incident reviews" },
  { tool: "On-call", practice: "cross-functional incident leadership" },
];

const DELIVERY_LOOP = [
  { step: "01", title: "Provision", detail: "Terraform, Ansible, Linux (Ubuntu)" },
  { step: "02", title: "Ship", detail: "Jenkins, GitHub Actions, Git workflows" },
  { step: "03", title: "Observe", detail: "dashboards, alerts, SLO visibility" },
  { step: "04", title: "Respond", detail: "on-call, RCA, remediation, follow-up" },
  { step: "05", title: "Optimize", detail: "right-sizing, FinOps, reliability tuning" },
];

function ScopePanel() {
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {PLATFORM_SCOPE.map((item, i) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="rounded border border-dash-border/60 bg-surface-deep/80 px-3 py-2.5"
        >
          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
            {item.label}
          </p>
          <p className="font-mono text-lg font-bold text-dash-green">{item.value}</p>
          <p className="font-mono text-[10px] text-muted">{item.detail}</p>
        </motion.div>
      ))}
    </div>
  );
}

function ObservabilityPanel() {
  return (
    <div className="space-y-2">
      {OBSERVABILITY.map((item, i) => (
        <motion.div
          key={item.tool}
          initial={{ opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="flex items-start justify-between gap-3 rounded border border-dash-border/50 bg-surface-deep/60 px-3 py-2"
        >
          <p className="shrink-0 font-mono text-xs font-semibold text-dash-cyan">
            {item.tool}
          </p>
          <p className="text-right font-mono text-[10px] leading-snug text-muted">
            {item.practice}
          </p>
        </motion.div>
      ))}
    </div>
  );
}

function DeliveryPanel() {
  return (
    <div className="space-y-2">
      {DELIVERY_LOOP.map((item, i) => (
        <motion.div
          key={item.step}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07 }}
          className="flex gap-3 rounded border border-dash-border/50 bg-surface-deep/60 px-3 py-2.5"
        >
          <span className="font-mono text-xs text-dash-green">{item.step}</span>
          <div>
            <p className="font-mono text-xs font-semibold text-heading">{item.title}</p>
            <p className="font-mono text-[10px] text-muted">{item.detail}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function OpsOverview() {
  return (
    <AnimatedSection id="operations">
      <SectionHeader
        label="Operations"
        title="How I Run Production"
        description="Platform scope, observability practices, and the delivery loop I use for blockchain infrastructure in production."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grafana-glass p-4 sm:p-5"
        >
          <div className="mb-3 border-b border-dash-border/50 pb-2">
            <p className="font-mono text-xs text-dash-cyan">Platform Scope</p>
            <p className="font-mono text-[10px] text-muted">scale I operate today</p>
          </div>
          <ScopePanel />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="grafana-glass p-4 sm:p-5"
        >
          <div className="mb-3 flex items-center justify-between border-b border-dash-border/50 pb-2">
            <div>
              <p className="font-mono text-xs text-dash-cyan">Observability</p>
              <p className="font-mono text-[10px] text-muted">tools & SRE practices</p>
            </div>
            <span className="flex items-center gap-1 font-mono text-[9px] text-dash-green">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-dash-green" />
              ON-CALL
            </span>
          </div>
          <ObservabilityPanel />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grafana-glass p-4 sm:p-5"
        >
          <div className="mb-3 border-b border-dash-border/50 pb-2">
            <p className="font-mono text-xs text-dash-cyan">Delivery Loop</p>
            <p className="font-mono text-[10px] text-muted">provision → ship → observe → respond</p>
          </div>
          <DeliveryPanel />
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
