"use client";

import { motion } from "framer-motion";
import { CATEGORY_ICONS, SKILL_CATEGORIES } from "@/lib/skills-data";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

export default function SkillsSection() {
  return (
    <AnimatedSection id="stack">
      <SectionHeader
        label="What and How"
        title="Skills & Tools"
        description="A focused toolset for high-availability blockchain and multi-cloud infrastructure."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, i) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 3) * 0.1 + Math.floor(i / 3) * 0.1 }}
            whileHover={{
              borderColor: "#00d4ff",
              boxShadow: "0 -4px 20px rgba(0, 212, 255, 0.12)",
            }}
            className="card-panel card-panel-hover flex flex-col gap-3 p-4"
          >
            <h3 className="flex items-center gap-2 text-sm font-semibold text-heading">
              <span aria-hidden="true">{CATEGORY_ICONS[category.title] ?? "⚙️"}</span>
              {category.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-full border border-[#2a3a4a] bg-[#1a2332] px-3 py-1 text-sm text-muted transition hover:border-accent-cyan hover:text-white"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </AnimatedSection>
  );
}
