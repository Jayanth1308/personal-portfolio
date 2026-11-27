"use client";

import { motion } from "framer-motion";
import DownloadResumeButton from "@/components/portfolio/DownloadResumeButton";
import { IconArrowRight, IconExternalLink } from "@/components/icons";
import {
  CV_CONTACT,
  HERO_LEAD,
  HERO_SUPPORT,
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
            DevOps / SRE · Open to work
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
            className="mb-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
          >
            {HERO_SUPPORT}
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
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              Book a call
              <IconExternalLink className="h-4 w-4" />
            </a>
            <a href="#experience" className="btn-secondary">
              Experience
              <IconArrowRight className="h-4 w-4" />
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
