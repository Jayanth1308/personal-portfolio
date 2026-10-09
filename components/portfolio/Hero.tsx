"use client";

import { motion } from "framer-motion";
import DownloadResumeButton from "@/components/portfolio/DownloadResumeButton";
import { IconArrowRight, IconExternalLink } from "@/components/icons";
import {
  CV_CONTACT,
  CV_RESUME_TITLE,
  AVAILABILITY_TAG,
  HERO_TAGLINE,
  LINKEDIN_HEADLINE,
} from "@/lib/cv-content";
import HeroStats from "@/components/dashboard/HeroStats";
import HeroTerminal from "@/components/dashboard/HeroTerminal";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08 },
  }),
};

export default function Hero() {
  return (
    <section id="hero" className="relative">
      <div className="max-w-3xl">
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-muted"
          >
            DevOps / SRE · {AVAILABILITY_TAG}
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-heading mb-3 text-4xl font-semibold tracking-tight text-heading sm:text-5xl lg:text-6xl"
          >
            I&apos;m{" "}
            <span className="bg-gradient-to-r from-dash-cyan to-dash-green bg-clip-text text-transparent">
              Jayanth G B
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-heading mb-2 text-lg font-medium text-heading/80 sm:text-xl"
          >
            {CV_RESUME_TITLE}
          </motion.p>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-4 text-sm leading-relaxed text-muted sm:text-base"
          >
            {LINKEDIN_HEADLINE}
          </motion.p>

          <motion.p
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-6 font-mono text-sm text-dash-green-soft sm:text-base"
          >
            {HERO_TAGLINE}
          </motion.p>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-3"
          >
            <DownloadResumeButton variant="primary" />
            <a href="#experience" className="btn-secondary">
              View Experience
              <IconArrowRight className="h-4 w-4" />
            </a>
            <a href="#systems" className="btn-secondary">
              Selected systems
              <IconArrowRight className="h-4 w-4" />
            </a>
            <a
              href={CV_CONTACT.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              LinkedIn
              <IconExternalLink className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8"
          >
            <HeroStats />
          </motion.div>

          <motion.div
            custom={7}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-8"
          >
            <HeroTerminal />
          </motion.div>
      </div>
    </section>
  );
}
