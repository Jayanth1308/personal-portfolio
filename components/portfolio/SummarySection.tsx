"use client";

import { motion } from "framer-motion";
import {
  PORTFOLIO_SUMMARY,
  SUMMARY_FOCUS_LEFT,
  SUMMARY_FOCUS_RIGHT,
} from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0 },
};

function BulletList({
  items,
  dotColor,
}: {
  items: readonly string[];
  dotColor: string;
}) {
  return (
    <motion.ul
      variants={listVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="space-y-2"
    >
      {items.map((item) => (
        <motion.li
          key={item}
          variants={itemVariants}
          className="flex gap-2 text-sm text-heading/80"
        >
          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} />
          <span>{item}</span>
        </motion.li>
      ))}
    </motion.ul>
  );
}

export default function SummarySection() {
  return (
    <AnimatedSection id="summary">
      <SectionHeader label="About My Work" title="Professional Summary" />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <p className="text-base leading-relaxed text-muted sm:text-lg">
          {PORTFOLIO_SUMMARY}
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <BulletList items={SUMMARY_FOCUS_LEFT} dotColor="bg-accent-cyan" />
          <BulletList items={SUMMARY_FOCUS_RIGHT} dotColor="bg-accent-green" />
        </div>
      </div>
    </AnimatedSection>
  );
}
