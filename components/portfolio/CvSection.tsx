"use client";

import { track } from "@vercel/analytics";
import { IconArrowRight, IconFileText } from "@/components/icons";
import { DOWNLOAD_FILENAMES } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

const DOWNLOAD_OPTIONS = [
  {
    label: "View online",
    description: "Print-friendly layout with full work history",
    href: "/cv",
    action: "View CV",
  },
  {
    label: "Download PDF",
    description: "ATS-ready single-page resume",
    href: "/api/cv/pdf",
    action: "PDF",
    download: DOWNLOAD_FILENAMES.pdf,
  },
  {
    label: "Download DOCX",
    description: "Editable Word format for recruiters",
    href: "/api/cv/docx",
    action: "DOCX",
    download: DOWNLOAD_FILENAMES.docx,
  },
] as const;

export default function CvSection() {
  return (
    <AnimatedSection id="cv">
      <SectionHeader
        label="Full resume"
        title="CV / Resume"
        description="Full detail online; PDF/DOCX downloads use a one-page ATS-optimized version with broader DevOps/SRE framing."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {DOWNLOAD_OPTIONS.map((option) => (
          <a
            key={option.label}
            href={option.href}
            onClick={() => track("resume_open", { option: option.action })}
            {...("download" in option && option.download
              ? { download: option.download }
              : {})}
            className="card-panel-hover group flex cursor-pointer flex-col rounded-lg border border-card-border bg-card p-5 transition-colors duration-200 hover:border-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan transition-colors duration-200 group-hover:bg-accent-cyan/15">
              <IconFileText className="h-5 w-5" />
            </div>
            <p className="font-heading text-base font-semibold text-heading">
              {option.label}
            </p>
            <p className="mt-1 flex-1 text-sm leading-relaxed text-muted">
              {option.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-cyan transition-colors duration-200 group-hover:text-accent-green">
              {option.action}
              <IconArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </div>
    </AnimatedSection>
  );
}
