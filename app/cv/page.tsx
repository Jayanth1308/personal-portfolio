import type { Metadata } from "next";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";
import { PrintCvButton } from "./PrintCvButton";
import {
  CV_CONTACT,
  CV_JOB_TITLE,
  CV_LOCATION_LINE,
  CV_NAME,
  CORE_COMPETENCIES,
  DOWNLOAD_FILENAMES,
  EDUCATION,
  KEY_ACHIEVEMENTS,
  PROFESSIONAL_SUMMARY,
  TECHNICAL_SKILLS,
  WORK_EXPERIENCE,
} from "@/lib/cv-content";

export const metadata: Metadata = {
  title: `Resume | ${CV_NAME} | ${CV_JOB_TITLE}`,
  description: `Resume of ${CV_NAME} – ${CV_JOB_TITLE}. Kubernetes, Terraform, Ansible, Linux, GCP, AWS (familiar), Grafana, Prometheus, Git, YAML, CI/CD, SRE, FinOps, Supra.`,
  alternates: { canonical: "/cv" },
  keywords: [
    "DevOps Engineer",
    "SRE",
    "Blockchain",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "Linux",
    "Ubuntu",
    "GCP",
    "AWS",
    "DigitalOcean",
    "Grafana",
    "Prometheus",
    "InfluxDB",
    "RabbitMQ",
    "IAM",
    "SSO",
    "HashiCorp Vault",
    "Git",
    "YAML",
    "CI/CD",
    "FinOps",
    "Supra",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: CV_NAME,
  jobTitle: CV_JOB_TITLE,
  email: CV_CONTACT.email,
  url: CV_CONTACT.portfolio.url,
  sameAs: [CV_CONTACT.linkedin.url, CV_CONTACT.github.url, CV_CONTACT.medium.url],
  worksFor: { "@type": "Organization", name: "Supra" },
  alumniOf: { "@type": "CollegeOrUniversity", name: EDUCATION.school },
  knowsAbout: [
    "Kubernetes",
    "Terraform",
    "Ansible",
    "Linux",
    "Docker",
    "GCP",
    "AWS",
    "Grafana",
    "Prometheus",
    "Alertmanager",
    "InfluxDB",
    "RabbitMQ",
    "HashiCorp Vault",
    "IAM",
    "Git",
    "YAML",
    "CI/CD",
    "FinOps",
    "SRE",
  ],
};

function SectionRule() {
  return (
    <div className="mt-1.5 h-px w-full bg-gradient-to-r from-accent-cyan/40 via-card-border to-transparent print:bg-slate-300" />
  );
}

function SectionHeading({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="font-heading text-lg font-bold text-heading print:text-black"
    >
      {children}
    </h2>
  );
}

export default function CVPage() {
  return (
    <div className="page-bg cv-page min-h-screen text-foreground print:bg-white print:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 print:py-6">
        <div className="no-print print:hidden mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex cursor-pointer items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-accent-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
          >
            ← Back to portfolio
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <ThemeToggle />
            <PrintCvButton
              pdfFilename={DOWNLOAD_FILENAMES.pdf}
              docxFilename={DOWNLOAD_FILENAMES.docx}
            />
          </div>
        </div>

        <main
          id="resume-content"
          className="single-column-resume rounded-xl border border-card-border bg-surface-panel p-6 shadow-sm sm:p-8 print:border-0 print:bg-transparent print:p-0 print:shadow-none"
        >
          <header className="mb-8 text-center print:mb-6">
            <h1 className="font-heading text-3xl font-bold text-heading sm:text-4xl print:text-2xl print:text-black">
              {CV_NAME}
            </h1>
            <p className="mt-1 text-sm font-semibold text-muted print:text-black">
              {CV_JOB_TITLE}
            </p>
            <p className="mt-1 font-mono text-xs text-muted print:text-black">
              {CV_LOCATION_LINE}
            </p>
            <p className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted print:text-black">
              <a
                href={CV_CONTACT.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="cursor-pointer text-accent-cyan underline transition-colors duration-200 hover:text-accent-green print:text-black print:no-underline"
              >
                {CV_CONTACT.linkedin.label}
              </a>
              <span className="text-card-border print:text-black">|</span>
              <a
                href={`mailto:${CV_CONTACT.email}`}
                className="cursor-pointer text-accent-cyan underline transition-colors duration-200 hover:text-accent-green print:text-black print:no-underline"
              >
                {CV_CONTACT.email}
              </a>
              <span className="text-card-border print:text-black">|</span>
              <a
                href={CV_CONTACT.github.url}
                target="_blank"
                rel="noreferrer"
                className="cursor-pointer text-accent-cyan underline transition-colors duration-200 hover:text-accent-green print:text-black print:no-underline"
              >
                {CV_CONTACT.github.label}
              </a>
              <span className="text-card-border print:text-black">|</span>
              <a
                href={CV_CONTACT.portfolio.url}
                target="_blank"
                rel="noreferrer"
                className="cursor-pointer text-accent-cyan underline transition-colors duration-200 hover:text-accent-green print:text-black print:no-underline"
              >
                {CV_CONTACT.portfolio.label}
              </a>
              <span className="text-card-border print:text-black">|</span>
              <a
                href={CV_CONTACT.medium.url}
                target="_blank"
                rel="noreferrer"
                className="cursor-pointer text-accent-cyan underline transition-colors duration-200 hover:text-accent-green print:text-black print:no-underline"
              >
                {CV_CONTACT.medium.label}
              </a>
            </p>
          </header>

          <section
            aria-labelledby="summary-heading"
            className="mb-6 rounded-lg border border-card-border bg-surface-deep p-4 print:border-slate-300 print:bg-slate-100"
          >
            <SectionHeading id="summary-heading">
              Professional Summary
            </SectionHeading>
            <SectionRule />
            <p className="mt-3 text-sm leading-relaxed text-muted print:text-black">
              {PROFESSIONAL_SUMMARY}
            </p>
            <p className="mt-3 text-xs text-muted print:text-black">
              <span className="font-semibold text-heading print:text-black">
                Core Competencies:
              </span>{" "}
              {CORE_COMPETENCIES}
            </p>
          </section>

          <section
            aria-labelledby="achievements-heading"
            className="mb-6 border-t border-card-border pt-6 print:border-slate-300 print:pt-4"
          >
            <SectionHeading id="achievements-heading">
              Key Achievements
            </SectionHeading>
            <SectionRule />
            <ul className="mt-4 list-inside list-disc space-y-1.5 text-sm text-muted print:text-black">
              {KEY_ACHIEVEMENTS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <div className="space-y-6 border-t border-card-border pt-6 print:border-slate-300 print:pt-4">
            <section aria-labelledby="work-experience-heading">
              <SectionHeading id="work-experience-heading">
                Work Experience
              </SectionHeading>
              <SectionRule />
              <div className="mt-4 space-y-5">
                {WORK_EXPERIENCE.map((job, idx) => (
                  <article key={`${job.company}-${job.dateRange}-${idx}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-heading font-bold text-heading print:text-black">
                        {job.company}
                      </p>
                      <p className="font-mono text-sm text-muted print:text-black">
                        {job.dateRange}
                      </p>
                    </div>
                    <p className="mt-0.5 text-sm text-muted print:text-black">
                      {job.role}
                    </p>
                    <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-muted print:text-black">
                      {job.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="skills-heading">
              <SectionHeading id="skills-heading">
                Technical Skills
              </SectionHeading>
              <SectionRule />
              <div className="mt-4 space-y-2 text-sm text-muted print:text-black">
                {TECHNICAL_SKILLS.map((row) => (
                  <p key={row.label}>
                    <strong className="text-heading print:text-black">
                      {row.label}
                    </strong>{" "}
                    {row.value}
                  </p>
                ))}
              </div>
            </section>

            <section aria-labelledby="education-heading">
              <SectionHeading id="education-heading">Education</SectionHeading>
              <SectionRule />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-heading font-bold text-heading print:text-black">
                  {EDUCATION.school}
                </p>
                <p className="font-mono text-sm text-muted print:text-black">
                  {EDUCATION.dateRange}
                </p>
              </div>
              <p className="mt-0.5 text-sm text-muted print:text-black">
                {EDUCATION.degree}
              </p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
