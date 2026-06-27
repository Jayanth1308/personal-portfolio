"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import { KEY_ACHIEVEMENTS } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

const CALLOUT = KEY_ACHIEVEMENTS[3];

const METRICS = [
  {
    display: "95–99%",
    countFrom: 95,
    countTo: 99,
    suffix: "%",
    isRange: true,
    label: "Uptime SLA",
    delay: 0,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    display: "100+",
    countFrom: 0,
    countTo: 100,
    suffix: "+",
    isRange: false,
    label: "Validator Nodes",
    delay: 200,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.54a4.5 4.5 0 00-3.242-7.244l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
      </svg>
    ),
  },
  {
    display: "50+",
    countFrom: 0,
    countTo: 50,
    suffix: "+",
    isRange: false,
    label: "RPC Endpoints",
    delay: 400,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3a3 3 0 100 6h13.5a3 3 0 100-6" />
      </svg>
    ),
  },
  {
    display: "40%",
    countFrom: 0,
    countTo: 40,
    suffix: "%",
    isRange: false,
    label: "MTTR Reduction",
    delay: 600,
    icon: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

function MetricCard({
  metric,
}: {
  metric: (typeof METRICS)[number];
}) {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "-40px" });

  return (
    <motion.div
      ref={ref}
      whileHover={{ scale: 1.03, boxShadow: "0 0 24px rgba(0, 212, 255, 0.2)" }}
      className="card-panel relative overflow-hidden border-t-[3px] border-t-accent-cyan p-5"
    >
      <div className="absolute right-4 top-4 text-accent-cyan opacity-60">
        {metric.icon}
      </div>
      <p className="font-mono text-3xl font-bold text-heading sm:text-4xl">
        {inView ? (
          metric.isRange ? (
            <>
              95–
              <CountUp
                start={metric.countFrom}
                end={metric.countTo}
                duration={2}
                suffix={metric.suffix}
                delay={metric.delay / 1000}
              />
            </>
          ) : (
            <CountUp
              start={metric.countFrom}
              end={metric.countTo}
              duration={2}
              suffix={metric.suffix}
              delay={metric.delay / 1000}
            />
          )
        ) : (
          metric.isRange ? "0%" : `0${metric.suffix}`
        )}
      </p>
      <p className="mt-2 text-sm text-muted">{metric.label}</p>
    </motion.div>
  );
}

export default function MetricsSection() {
  return (
    <AnimatedSection id="achievements">
      <SectionHeader label="Impact" title="Key Achievements" />

      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        {METRICS.map((metric, i) => (
          <motion.div
            key={metric.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <MetricCard metric={metric} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="border-l-[3px] border-l-accent-cyan bg-card/50 px-5 py-4 text-sm text-heading/90 sm:text-base"
      >
        {CALLOUT}
      </motion.div>
    </AnimatedSection>
  );
}
