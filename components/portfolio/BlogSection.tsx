"use client";

import { motion } from "framer-motion";
import { IconExternalLink } from "@/components/icons";
import { FEATURED_BLOG } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

export default function BlogSection() {
  return (
    <AnimatedSection id="blog">
      <SectionHeader
        label="Writing"
        title="DevOps Journey"
        description="Background story for recruiters and engineers — how I got into production infrastructure."
      />

      <motion.a
        href={FEATURED_BLOG.url}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="card-panel-hover group flex cursor-pointer flex-col rounded-xl border border-card-border bg-card p-6 transition-colors duration-200 hover:border-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan sm:p-8"
      >
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-card-border bg-surface-deep px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            {FEATURED_BLOG.platform}
          </span>
          <span className="font-mono text-[10px] text-muted">Featured article</span>
        </div>

        <h3 className="font-heading text-xl font-semibold text-heading transition-colors duration-200 group-hover:text-accent-cyan sm:text-2xl">
          {FEATURED_BLOG.title}
        </h3>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
          {FEATURED_BLOG.excerpt}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-cyan">
          Read on Medium
          <IconExternalLink className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </motion.a>
    </AnimatedSection>
  );
}
