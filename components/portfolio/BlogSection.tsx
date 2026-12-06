"use client";

import { motion } from "framer-motion";
import { IconExternalLink } from "@/components/icons";
import { BLOG_POSTS } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

export default function BlogSection() {
  return (
    <AnimatedSection id="blog">
      <SectionHeader
        label="Writing"
        title="On Medium"
        description="Notes on production infrastructure, and the concepts I wish someone had explained with a simple picture."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {BLOG_POSTS.map((post, i) => (
          <motion.a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.06, ease: "easeOut" }}
            className="card-panel-hover group flex h-full cursor-pointer flex-col rounded-xl border border-card-border bg-card p-6 transition-colors duration-200 hover:border-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-card-border bg-surface-deep px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted">
                {post.platform}
              </span>
              <span className="font-mono text-[10px] text-muted">{post.label}</span>
            </div>

            <h3 className="font-heading text-lg font-semibold text-heading transition-colors duration-200 group-hover:text-accent-cyan sm:text-xl">
              {post.title}
            </h3>

            <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
              {post.excerpt}
            </p>

            <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent-cyan">
              Read on Medium
              <IconExternalLink className="h-4 w-4" />
            </span>
          </motion.a>
        ))}
      </div>
    </AnimatedSection>
  );
}
