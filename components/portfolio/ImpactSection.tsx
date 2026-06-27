"use client";

import { motion } from "framer-motion";
import {
  IconCheckCircle,
  IconGauge,
  IconRocket,
  IconTrendingUp,
} from "@/components/icons";
import { KEY_ACHIEVEMENTS } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

const ACHIEVEMENT_ICONS = [
  IconGauge,
  IconTrendingUp,
  IconCheckCircle,
  IconRocket,
] as const;

export default function ImpactSection() {
  return (
    <AnimatedSection id="achievements">
      <SectionHeader label="Impact" title="Key Achievements" />

      <div className="grid gap-4 sm:grid-cols-2">
        {KEY_ACHIEVEMENTS.map((achievement, i) => {
          const Icon = ACHIEVEMENT_ICONS[i] ?? IconCheckCircle;
          return (
            <motion.div
              key={achievement}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
              className="card-panel-hover dashboard-panel cursor-default border-l-[3px] border-l-dash-cyan p-5"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent-cyan/10 text-dash-cyan">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Highlight {i + 1}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-heading/90 sm:text-base">
                {achievement}
              </p>
            </motion.div>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
