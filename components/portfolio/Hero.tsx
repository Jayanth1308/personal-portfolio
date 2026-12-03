"use client";

import { track } from "@vercel/analytics";
import { motion } from "framer-motion";
import DownloadResumeButton from "@/components/portfolio/DownloadResumeButton";
import { IconArrowRight, IconExternalLink } from "@/components/icons";
import {
  AVAILABILITY_TAG,
  CV_CONTACT,
  CV_LOCATION,
  HERO_LEAD,
  WORK_MODES,
  YEARS_EXPERIENCE,
  HERO_SUPPORT,
} from "@/lib/cv-content";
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
    <section id="hero" className="relative grid items-start gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
      <div>
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-3 font-mono text-sm uppercase tracking-[0.3em] text-muted"
          >
            DevOps / SRE · {YEARS_EXPERIENCE} · Open to work
          </motion.p>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="font-heading mb-4 text-4xl font-semibold tracking-tight text-heading sm:text-5xl lg:text-6xl"
          >
            I&apos;m{" "}
            <span className="bg-gradient-to-r from-dash-cyan to-dash-green bg-clip-text text-transparent">
              Jayanth
            </span>
            . {HERO_LEAD.split("production")[0]}
            <span className="text-dash-green-soft">production</span>
            {HERO_LEAD.split("production")[1]}
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-3 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {HERO_SUPPORT}
          </motion.p>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mb-6 flex flex-col gap-3 font-mono text-xs text-muted"
          >
            <span>{CV_LOCATION} · Remote or hybrid · IST</span>
            <span className="flex flex-wrap items-center gap-2" aria-label={AVAILABILITY_TAG}>
              <span className="flex items-center gap-2 text-heading">
                <span className="live-dot inline-block h-1.5 w-1.5 rounded-full bg-dash-green" />
                Available for
              </span>
              {WORK_MODES.map((mode) => (
                <span
                  key={mode}
                  className="rounded-full border border-dash-green/40 bg-dash-green/10 px-2.5 py-1 text-[11px] text-dash-green-soft"
                >
                  {mode}
                </span>
              ))}
            </span>
          </motion.p>

          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap gap-3"
          >
            <DownloadResumeButton variant="primary" />
            <a
              href={CV_CONTACT.calendly.url}
              onClick={() => track("book_call")}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              Book a call
              <IconExternalLink className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.p
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs"
          >
            <a href="#systems" className="term-link inline-flex items-center gap-1">
              See the work <IconArrowRight className="h-3.5 w-3.5" />
            </a>
            <a href="#services" className="term-link inline-flex items-center gap-1">
              Hire me for a project <IconArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.p>

      </div>

      <motion.div
        custom={7}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="lg:pt-8"
      >
        <HeroTerminal />
      </motion.div>
    </section>
  );
}
