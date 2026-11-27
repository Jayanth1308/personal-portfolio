"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_SUMMARY, PRACTICE_LAYERS } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

export default function SummarySection() {
  return (
    <AnimatedSection id="summary">
      <SectionHeader
        label="Practice"
        title="Four layers, one production mindset."
        description={PORTFOLIO_SUMMARY}
      />

      <div className="grid gap-4 md:grid-cols-2">
        {PRACTICE_LAYERS.map((layer, index) => (
          <motion.article
            key={layer.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: index * 0.05 }}
            className="card-panel-hover rounded-xl border border-card-border bg-surface-panel p-5"
          >
            <h3 className="font-heading text-lg font-semibold text-heading">
              {layer.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {layer.summary}
            </p>
            <ul className="mt-4 space-y-2">
              {layer.points.map((point) => (
                <li
                  key={point}
                  className="flex gap-2 font-mono text-xs leading-relaxed text-heading/80"
                >
                  <span className="text-dash-green">+</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </AnimatedSection>
  );
}
