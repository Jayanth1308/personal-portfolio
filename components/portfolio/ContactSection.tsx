"use client";

import { track } from "@vercel/analytics";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useInView } from "react-intersection-observer";
import { IconCopy, IconCalendar, IconExternalLink } from "@/components/icons";
import { AVAILABILITY_DETAIL, AVAILABILITY_TAG, CV_CONTACT } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

const LINES = [
  { type: "prompt", content: "jayanth@portfolio:~$" },
  { type: "cmd", content: "> contact --email" },
  { type: "value", content: CV_CONTACT.email, action: "copy-email" as const },
  { type: "cmd", content: "> contact --phone" },
  {
    type: "value",
    content: CV_CONTACT.phone,
    action: "copy-phone" as const,
    href: `tel:${CV_CONTACT.phone.replace(/\s/g, "")}`,
  },
  { type: "cmd", content: "> contact --linkedin" },
  {
    type: "value",
    content: CV_CONTACT.linkedin.path,
    action: "open" as const,
    url: CV_CONTACT.linkedin.url,
  },
  { type: "cmd", content: "> contact --github" },
  {
    type: "value",
    content: CV_CONTACT.github.path,
    action: "open" as const,
    url: CV_CONTACT.github.url,
  },
  { type: "cmd", content: "> contact --blog" },
  {
    type: "value",
    content: CV_CONTACT.medium.path,
    action: "open" as const,
    url: CV_CONTACT.medium.url,
  },
  { type: "cmd", content: "> contact --book-call" },
  {
    type: "value",
    content: `${CV_CONTACT.calendly.path} (${CV_CONTACT.calendly.duration})`,
    action: "open" as const,
    url: CV_CONTACT.calendly.url,
  },
];

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, rootMargin: "-60px" });
  const [visibleLines, setVisibleLines] = useState(0);
  const [copied, setCopied] = useState<null | "email" | "phone">(null);

  useEffect(() => {
    if (inView && visibleLines < LINES.length) {
      const timer = setTimeout(() => setVisibleLines((v) => v + 1), 350);
      return () => clearTimeout(timer);
    }
  }, [inView, visibleLines]);

  const copyValue = async (value: string, kind: "email" | "phone") => {
    await navigator.clipboard.writeText(value);
    setCopied(kind);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <AnimatedSection id="contact">
      <SectionHeader
        label="To Get In Touch"
        title="Contact Me"
        description={`${AVAILABILITY_TAG} — ${AVAILABILITY_DETAIL}`}
      />

      <a
        href={CV_CONTACT.calendly.url}
              onClick={() => track("book_call")}
        target="_blank"
        rel="noreferrer"
        className="card-panel-hover mb-6 flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-card-border bg-card p-5 transition-colors duration-200 hover:border-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan sm:p-6"
      >
        <div>
          <p className="font-heading text-lg font-semibold text-heading">
            {CV_CONTACT.calendly.label}
          </p>
          <p className="mt-1 text-sm text-muted">
            Recruiters, hiring managers & freelance inquiries · IST (UTC+5:30)
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-accent-cyan/30 bg-accent-cyan/10 px-4 py-2 font-mono text-xs text-accent-cyan sm:text-sm">
          <IconCalendar className="h-4 w-4" />
          Schedule
        </span>
      </a>

      <div
        ref={ref}
        className="overflow-hidden rounded-lg border border-card-border bg-surface-terminal font-mono text-sm"
      >
        <div className="space-y-3 p-5">
          {LINES.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {line.type === "prompt" && (
                <p className="text-muted">{line.content}</p>
              )}
              {line.type === "cmd" && (
                <p className="text-accent-cyan">{line.content}</p>
              )}
              {line.type === "value" && (
                <div className="flex flex-wrap items-center justify-between gap-3 pl-2">
                  {line.action === "copy-email" && (
                    <>
                      <a
                        href={`mailto:${CV_CONTACT.email}`}
                        className="cursor-pointer text-heading transition-colors duration-200 hover:text-accent-cyan"
                      >
                        {line.content}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyValue(CV_CONTACT.email, "email")}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-card-border px-3 py-1 text-xs text-muted transition-colors duration-200 hover:border-accent-cyan hover:text-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                      >
                        <IconCopy className="h-3.5 w-3.5" />
                        {copied === "email" ? "Copied" : "Copy"}
                      </button>
                    </>
                  )}
                  {line.action === "copy-phone" && (
                    <>
                      <a
                        href={line.href}
                        className="cursor-pointer text-heading transition-colors duration-200 hover:text-accent-cyan"
                      >
                        {line.content}
                      </a>
                      <button
                        type="button"
                        onClick={() => copyValue(CV_CONTACT.phone, "phone")}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-card-border px-3 py-1 text-xs text-muted transition-colors duration-200 hover:border-accent-cyan hover:text-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                      >
                        <IconCopy className="h-3.5 w-3.5" />
                        {copied === "phone" ? "Copied" : "Copy"}
                      </button>
                    </>
                  )}
                  {line.action === "open" && (
                    <>
                      <span className="text-heading">{line.content}</span>
                      <a
                        href={line.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-card-border px-3 py-1 text-xs text-muted transition-colors duration-200 hover:border-accent-cyan hover:text-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                      >
                        <IconExternalLink className="h-3.5 w-3.5" />
                        Open
                      </a>
                    </>
                  )}
                </div>
              )}
            </motion.div>
          ))}

          {inView && (
            <p className="text-accent-cyan">
              {"> "}
              <span className="cursor-blink">_</span>
            </p>
          )}
        </div>
      </div>
    </AnimatedSection>
  );
}
