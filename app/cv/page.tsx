import type { Metadata } from "next";
import Link from "next/link";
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

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: `Resume | ${CV_NAME} | ${CV_JOB_TITLE}`,
  description: `Resume of ${CV_NAME} – ${CV_JOB_TITLE}. Kubernetes, Terraform, Ansible, Linux, GCP, AWS (familiar), Grafana, Prometheus, Git, YAML, CI/CD, SRE, FinOps, Supra.`,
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
  sameAs: [CV_CONTACT.linkedin.url],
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
    "InfluxDB",
    "RabbitMQ",
    "IAM",
    "Git",
    "YAML",
    "CI/CD",
    "FinOps",
    "SRE",
  ],
};

function SectionRule() {
  return <div className="mt-1 h-px w-full bg-slate-700 print:bg-slate-300" />;
}

export default function CVPage() {
  return (
    <div className="cv-page min-h-screen bg-slate-950 text-slate-100 print:bg-white print:text-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8 print:py-6">
        <div className="cv-download-toolbar no-print print:hidden mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-sky-400"
          >
            ← Back to portfolio
          </Link>
          <PrintCvButton
            pdfFilename={DOWNLOAD_FILENAMES.pdf}
            docxFilename={DOWNLOAD_FILENAMES.docx}
          />
        </div>

        <main id="resume-content" className="single-column-resume">
          {/* Name & contact */}
          <header className="mb-8 text-center print:mb-6">
            <h1 className="text-3xl font-bold text-slate-50 sm:text-4xl print:text-2xl print:text-black">
              {CV_NAME}
            </h1>
            <p className="mt-1 text-sm font-semibold text-slate-300 print:text-black">
              {CV_JOB_TITLE}
            </p>
            <p className="mt-1 text-xs text-slate-300 print:text-black">
              {CV_LOCATION_LINE}
            </p>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-slate-300 print:text-black">
              <a
                href={CV_CONTACT.linkedin.url}
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 underline hover:text-sky-300 print:text-black print:no-underline"
              >
                {CV_CONTACT.linkedin.label}
              </a>
              <span className="text-slate-500 print:text-black">|</span>
              <a
                href={`mailto:${CV_CONTACT.email}`}
                className="text-sky-400 underline hover:text-sky-300 print:text-black print:no-underline"
              >
                {CV_CONTACT.email}
              </a>
              <span className="text-slate-500 print:text-black">|</span>
              <a
                href={CV_CONTACT.portfolio.url}
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 underline hover:text-sky-300 print:text-black print:no-underline"
              >
                {CV_CONTACT.portfolio.label}
              </a>
            </p>
          </header>

          {/* Summary */}
          <section
            aria-labelledby="summary-heading"
            className="mb-6 rounded-lg border border-slate-700 bg-slate-900/40 p-4 print:border-slate-300 print:bg-slate-100"
          >
            <h2
              id="summary-heading"
              className="mb-2 text-base font-bold text-slate-50 print:text-black"
            >
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 print:text-black">
              {PROFESSIONAL_SUMMARY}
            </p>
            <p className="mt-3 text-xs text-slate-300 print:text-black">
              <span className="font-semibold">Core Competencies:</span>{" "}
              {CORE_COMPETENCIES}
            </p>
          </section>

          {/* Key Achievements */}
          <section
            aria-labelledby="achievements-heading"
            className="mb-6 border-t border-slate-700 pt-6 print:border-slate-300 print:pt-4"
          >
            <h2
              id="achievements-heading"
              className="text-lg font-bold text-slate-50 print:text-black"
            >
              Key Achievements
            </h2>
            <SectionRule />
            <ul className="mt-4 list-inside list-disc space-y-1.5 text-sm text-slate-300 print:text-black">
              {KEY_ACHIEVEMENTS.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>

          <div className="space-y-6 border-t border-slate-700 pt-6 print:border-slate-300 print:pt-4">
            {/* Experience */}
            <section aria-labelledby="work-experience-heading">
              <h2
                id="work-experience-heading"
                className="text-lg font-bold text-slate-50 print:text-black"
              >
                Work Experience
              </h2>
              <SectionRule />
              <div className="mt-4 space-y-5">
                {WORK_EXPERIENCE.map((job, idx) => (
                  <article key={`${job.company}-${job.dateRange}-${idx}`}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-bold text-slate-100 print:text-black">
                        {job.company}
                      </p>
                      <p className="text-sm text-slate-400 print:text-black">
                        {job.dateRange}
                      </p>
                    </div>
                    <p className="mt-0.5 text-sm text-slate-300 print:text-black">
                      {job.role}
                    </p>
                    <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-300 print:text-black">
                      {job.bullets.map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            {/* Skills (before Education per guide) */}
            <section aria-labelledby="skills-heading">
              <h2
                id="skills-heading"
                className="text-lg font-bold text-slate-50 print:text-black"
              >
                Technical Skills
              </h2>
              <SectionRule />
              <div className="mt-4 space-y-2 text-sm text-slate-300 print:text-black">
                {TECHNICAL_SKILLS.map((row) => (
                  <p key={row.label}>
                    <strong className="text-slate-200 print:text-black">
                      {row.label}
                    </strong>{" "}
                    {row.value}
                  </p>
                ))}
              </div>
            </section>

            {/* Education last */}
            <section aria-labelledby="education-heading">
              <h2
                id="education-heading"
                className="text-lg font-bold text-slate-50 print:text-black"
              >
                Education
              </h2>
              <SectionRule />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-slate-100 print:text-black">
                  {EDUCATION.school}
                </p>
                <p className="text-sm text-slate-400 print:text-black">
                  {EDUCATION.dateRange}
                </p>
              </div>
              <p className="mt-0.5 text-sm text-slate-300 print:text-black">
                {EDUCATION.degree}
              </p>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
