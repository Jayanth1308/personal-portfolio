"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  GRID_SKILLS,
  SKILL_FILTERS,
  type SkillFilter,
} from "@/lib/skill-grid-data";
import AnimatedSection from "@/components/portfolio/AnimatedSection";
import SectionHeader from "@/components/portfolio/SectionHeader";

export default function SkillGrid() {
  const [filter, setFilter] = useState<SkillFilter>("all");
  const reducedMotion = useReducedMotion() ?? false;

  const visible = useMemo(
    () =>
      filter === "all"
        ? GRID_SKILLS
        : GRID_SKILLS.filter((s) => s.filters.includes(filter)),
    [filter],
  );

  return (
    <AnimatedSection id="stack">
      <SectionHeader
        label="What and How"
        title="Skills & Tools"
        description="A focused toolset for high-availability blockchain and multi-cloud infrastructure."
      />

      <div className="mb-5 flex flex-wrap gap-2">
        {SKILL_FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
              filter === f.id
                ? "border-dash-green bg-dash-green/10 text-dash-green"
                : "border-card-border text-muted hover:border-dash-cyan hover:text-heading"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div
        layout
        className="dashboard-panel flex flex-wrap gap-2 p-4 sm:p-5"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((skill) => (
            <motion.span
              key={skill.name}
              layout={!reducedMotion}
              initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
              transition={{ duration: reducedMotion ? 0 : 0.2 }}
              className="rounded-full border border-card-border bg-surface-deep px-3 py-1.5 font-mono text-xs text-heading transition hover:border-dash-cyan hover:text-dash-cyan sm:text-sm"
            >
              {skill.name}
            </motion.span>
          ))}
        </AnimatePresence>
      </motion.div>
    </AnimatedSection>
  );
}
