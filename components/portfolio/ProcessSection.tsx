"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

const STEPS = [
  {
    num: 1,
    title: "Understand Requirements",
    description:
      "I start by analyzing workload requirements, scalability needs, and cost constraints to define clear infrastructure goals and architecture direction.",
  },
  {
    num: 2,
    title: "Design & Provision",
    description:
      "I translate requirements into declarative infrastructure using Terraform & Ansible, ensuring repeatable, version-controlled deployments.",
  },
  {
    num: 3,
    title: "Monitor & Optimize",
    description:
      "Through Grafana dashboards, alerting, and FinOps analysis, I continuously monitor performance and optimize for reliability and cost.",
  },
  {
    num: 4,
    title: "Iterate & Scale",
    description:
      "I refine infrastructure based on metrics, user feedback, and changing requirements, ensuring systems scale efficiently and remain maintainable.",
  },
];

const DELAYS = [0, 0.1, 0.2, 0.3];

export default function ProcessSection() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "-80px" });

  return (
    <AnimatedSection id="process">
      <SectionHeader
        label="My Infrastructure Process"
        title="Process is Everything"
      />

      <div ref={ref} className="relative">
        <svg
          className="absolute left-[12%] right-[12%] top-10 hidden h-0.5 w-[76%] lg:block"
          viewBox="0 0 800 2"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <motion.line
            x1="0"
            y1="1"
            x2="800"
            y2="1"
            stroke="#00d4ff"
            strokeWidth="1"
            strokeDasharray="6 4"
            initial={{ strokeDashoffset: 800, opacity: 0 }}
            animate={inView ? { strokeDashoffset: 0, opacity: 0.5 } : {}}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            style={{ strokeDasharray: "6 4", strokeDashoffset: inView ? 0 : 800 }}
          />
        </svg>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: DELAYS[i] }}
              whileHover={{
                y: -8,
                borderColor: "#00d4ff",
                boxShadow: "0 0 20px rgba(0, 212, 255, 0.3)",
              }}
              className="card-panel card-panel-hover group space-y-3 p-5"
            >
              <div className="flex items-center gap-3">
                <div className="relative flex h-8 w-8 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-transparent opacity-0 transition-opacity group-hover:opacity-100 group-hover:animate-[spin_2s_linear_infinite] group-hover:border-accent-cyan/60" />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-accent-cyan/50 bg-accent-cyan/10 font-mono text-sm font-semibold text-accent-cyan">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-heading">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
