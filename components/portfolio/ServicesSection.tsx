"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import { IconCalendar, IconCheckCircle, IconExternalLink } from "@/components/icons";
import { CV_CONTACT, SERVICES } from "@/lib/cv-content";
import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

export default function ServicesSection() {
  return (
    <AnimatedSection id="services">
      <SectionHeader
        label="Work with me"
        title="Contract and freelance work."
        description="Three fixed-scope engagements, each the same work I do in production, with public code you can read first. Scope and rate are agreed on a short call. I'm also open to full-time roles."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article key={service.title} className="dashboard-panel flex h-full flex-col p-5 sm:p-6">
            <h3 className="font-heading text-lg font-semibold text-heading">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{service.for}</p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-dash-cyan">You get</p>
            <ul className="mt-2 flex-1 space-y-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex gap-2 text-sm leading-relaxed text-heading/90">
                  <IconCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-dash-green" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-card-border pt-4 font-mono text-xs">
              <Link href={`/work/${service.caseStudy}`} className="term-link">
                Case study →
              </Link>
              <a
                href={`${CV_CONTACT.github.url}/${service.example}`}
                onClick={() => track("github_open", { repo: service.example })}
                target="_blank"
                rel="noreferrer"
                className="term-link inline-flex items-center gap-1"
              >
                Code: {service.example}
                <IconExternalLink className="h-3 w-3" />
              </a>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
        <a
          href={CV_CONTACT.calendly.url}
          onClick={() => track("book_call", { from: "services" })}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          <IconCalendar className="h-4 w-4" />
          Book a 30-minute call
        </a>
        <a href={`mailto:${CV_CONTACT.email}?subject=Project%20enquiry`} className="term-link font-mono text-xs">
          or email {CV_CONTACT.email}
        </a>
      </div>
    </AnimatedSection>
  );
}
