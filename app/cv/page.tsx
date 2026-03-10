import type { Metadata } from "next";
import Link from "next/link";
import { PrintCvButton } from "./PrintCvButton";

export const metadata: Metadata = {
  title: "Resume | Jayanth G B | Blockchain DevOps Engineer",
  description:
    "Resume of Jayanth G B – Blockchain DevOps Engineer. Work Experience at Supra. Skills: Kubernetes, Terraform, Ansible, GCP, DigitalOcean, Latitude.sh bare-metal infrastructure, RPC infrastructure, Grafana, CI/CD, FinOps.",
  keywords: [
    "DevOps Engineer",
    "Blockchain",
    "Kubernetes",
    "Terraform",
    "Ansible",
    "GCP",
    "DigitalOcean",
    "RPC",
    "Grafana",
    "CI/CD",
    "Jenkins",
    "FinOps",
    "Supra",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Jayanth G B",
  jobTitle: "DevOps / Site Reliability Engineer (Blockchain Infrastructure)",
  email: "jayanth2k2@gmail.com",
  url: "https://jayanthgb.vercel.app",
  sameAs: ["https://www.linkedin.com/in/jayanth-gb"],
  worksFor: {
    "@type": "Organization",
    name: "Supra",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "United Institute of Technology",
  },
  knowsAbout: [
    "Kubernetes",
    "Terraform",
    "Ansible",
    "Docker",
    "GCP",
    "DigitalOcean",
    "Grafana",
    "RPC",
    "Blockchain",
    "CI/CD",
    "FinOps",
  ],
};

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
          <PrintCvButton />
        </div>

        <main id="resume-content">
          <header className="mb-10 text-center print:mb-8">
            <h1 className="text-3xl font-bold text-slate-50 sm:text-4xl print:text-2xl print:text-black">
              Jayanth G B
            </h1>
            <p className="mt-1 text-sm font-semibold text-slate-300 print:text-black">
              DevOps / Site Reliability Engineer (Blockchain Infrastructure)
            </p>
            <p className="mt-1 text-xs text-slate-300 print:text-black">
              Coimbatore, Tamil Nadu, India · +91-9952910324
            </p>
            <p className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-slate-300 print:text-black">
              <a
                href="https://www.linkedin.com/in/jayanth-gb"
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 underline hover:text-sky-300 print:text-black print:no-underline"
              >
                LinkedIn: linkedin.com/in/jayanth-gb
              </a>
              <span className="text-slate-500 print:text-black">|</span>
              <a
                href="mailto:jayanth2k2@gmail.com"
                className="text-sky-400 underline hover:text-sky-300 print:text-black print:no-underline"
              >
                jayanth2k2@gmail.com
              </a>
              <span className="text-slate-500 print:text-black">|</span>
              <a
                href="https://jayanthgb.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 underline hover:text-sky-300 print:text-black print:no-underline"
              >
                Portfolio: jayanthgb.vercel.app
              </a>
            </p>
          </header>

          <section aria-labelledby="summary-heading" className="mb-8 rounded-lg border border-slate-700 bg-slate-900/40 p-4 print:border-slate-300 print:bg-slate-100">
            <h2 id="summary-heading" className="mb-2 text-base font-bold text-slate-50 print:text-black">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-slate-200 print:text-black">
              DevOps / Site Reliability Engineer specializing in production-grade blockchain infrastructure, RPC endpoints, and validator systems across multi-cloud and bare-metal environments (GCP, DigitalOcean, Latitude.sh).
              Experienced in operating 100+ validator nodes and 50+ RPC endpoints with approximately 95–99% uptime for production systems, backed by real-time observability, incident response, and on-call readiness.
              Focused on infrastructure automation, CI/CD pipelines, and Kubernetes-based deployments to keep services scalable, fault-tolerant, and easy to operate.
              Consistently optimizes cloud spend, achieving up to 70% infrastructure cost reduction through right-sizing, FinOps analysis, and effective use of managed services and open-source tooling.
            </p>
            <p className="mt-3 text-xs text-slate-300 print:text-black">
              <span className="font-semibold">Core Competencies:</span>{" "}
              High Availability Architecture · Site Reliability Engineering (SRE) · Infrastructure Automation · Observability · Incident Response · FinOps Optimization · Distributed Systems
            </p>
          </section>

          <div className="space-y-6 border-t border-slate-700 pt-6 print:border-slate-300 print:pt-4">
            <section aria-labelledby="work-experience-heading">
              <h2
                id="work-experience-heading"
                className="text-lg font-bold text-slate-50 print:text-black"
              >
                Work Experience
              </h2>
              <div className="mt-1 h-px w-full bg-slate-700 print:bg-slate-300" />
              <div className="mt-4 space-y-5">
                <article>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-100 print:text-black">
                      Supra
                    </p>
                    <p className="text-sm text-slate-400 print:text-black">
                      October 2024 – Present
                    </p>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-300 print:text-black">
                    DevOps Engineer (Blockchain)
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-300 print:text-black">
                    <li>
                      Designed and operated 100+ validator nodes and 50+ RPC endpoints across multi-cloud and bare-metal environments (GCP, DigitalOcean, Latitude.sh), maintaining approximately 95–99% uptime with high-availability, load balancing, and failover.
                    </li>
                    <li>
                      Provisioned and managed cloud infrastructure across GCP and DigitalOcean (Compute Engine, Droplets, Cloud Run, App Platform); leveraged managed services and event-driven functions to optimize scalability and reduce operational overhead.
                    </li>
                    <li>
                      Implemented Grafana-based monitoring and custom dashboards with log/metric-based alerting, reducing MTTR by 40%, cutting false positives by ~30%, and maintaining SLO/SLA visibility via dashboards and log pipeline.
                    </li>
                    <li>
                      Automated infrastructure provisioning and configuration management using Terraform and Ansible; streamlined CI/CD (Jenkins, GitHub Actions, Cloud Build) for faster and safer releases.
                    </li>
                    <li>
                      Deployed and managed Kubernetes workloads including CronJobs, internal web applications, and observability stack components (Prometheus, Grafana, Loki, InfluxDB, RabbitMQ); configured Load Balancer services and custom metrics exporters to support highly available, scalable RPC infrastructure.
                    </li>
                    <li>
                      Configured IAM and Single Sign-On (SSO) for centralized access control and security hardening.
                    </li>
                    <li>
                      Participated in production on-call rotation for blockchain infrastructure; handled P1/P2 incidents, contributed to root cause analysis, and drove remediation and follow-up actions.
                    </li>
                    <li>
                      Owned end-to-end DevOps workflows for cross-chain services (Supranova.ai), aligning deployments with SLOs and reliability goals while maintaining deployment efficiency.
                    </li>
                    <li>
                      Built cost-tracking dashboards to monitor infrastructure usage and support 70% cost optimization initiatives.
                    </li>
                  </ul>
                </article>
                <article>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-100 print:text-black">
                      Supra
                    </p>
                    <p className="text-sm text-slate-400 print:text-black">
                      March 2024 – September 2024
                    </p>
                  </div>
                  <p className="mt-0.5 text-sm text-slate-300 print:text-black">
                    Associate DevOps Engineer (Blockchain)
                  </p>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-sm text-slate-300 print:text-black">
                    <li>
                      Helped run end-to-end DevOps workflows for cross-chain services (Supranova.ai), focusing on safe releases and reliable rollouts.
                    </li>
                    <li>
                      Deployed and maintained Full Node and RPC infrastructure in production across multi-cloud and bare-metal environments (GCP, DigitalOcean, Latitude.sh), including environment provisioning and scaling.
                    </li>
                    <li>
                      Contributed to high-availability and load balancer configuration for validator and RPC endpoints.
                    </li>
                    <li>
                      Built and maintained Grafana dashboards for monitoring; helped implement log/metric alerting and observability practices.
                    </li>
                    <li>
                      Contributed to infrastructure automation using Terraform and Ansible; assisted with CI/CD pipelines (Jenkins, GitHub Actions) and configuration management.
                    </li>
                    <li>
                      Supported FinOps and cost-tracking initiatives; helped document runbooks and on-call procedures.
                    </li>
                    <li>
                      Analysed GCP Security Command Center (SCC) findings for infrastructure code and workloads, identified vulnerabilities, and worked with the team to remediate misconfigurations for a more secure production environment.
                    </li>
                    <li>
                      Partnered with blockchain and backend teams on release planning, deployments, and incident response.
                    </li>
                  </ul>
                </article>
              </div>
            </section>

            <section aria-labelledby="education-heading">
              <h2
                id="education-heading"
                className="text-lg font-bold text-slate-50 print:text-black"
              >
                Education
              </h2>
              <div className="mt-1 h-px w-full bg-slate-700 print:bg-slate-300" />
              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-bold text-slate-100 print:text-black">
                  United Institute of Technology
                </p>
                <p className="text-sm text-slate-400 print:text-black">
                  November 2020 – May 2024
                </p>
              </div>
              <p className="mt-0.5 text-sm text-slate-300 print:text-black">
                Bachelor of Engineering, Robotics and Automation
              </p>
            </section>

            <section aria-labelledby="skills-heading">
              <h2
                id="skills-heading"
                className="text-lg font-bold text-slate-50 print:text-black"
              >
                Technical Skills
              </h2>
              <div className="mt-1 h-px w-full bg-slate-700 print:bg-slate-300" />
              <div className="mt-4 space-y-2 text-sm text-slate-300 print:text-black">
                <p>
                  <strong className="text-slate-200 print:text-black">Cloud & Bare Metal Platforms:</strong> GCP, DigitalOcean, Latitude.sh (bare metal)
                </p>
                <p>
                  <strong className="text-slate-200 print:text-black">Containerization & Orchestration:</strong> Docker, Kubernetes (CronJobs, Services, LoadBalancers, monitoring stack deployments)
                </p>
                <p>
                  <strong className="text-slate-200 print:text-black">Infrastructure as Code & Scripting:</strong> Terraform, Ansible, Bash, Python
                </p>
                <p>
                  <strong className="text-slate-200 print:text-black">CI/CD:</strong> Jenkins, GitHub Actions, Cloud Build
                </p>
                <p>
                  <strong className="text-slate-200 print:text-black">Monitoring & Observability:</strong> Grafana, Prometheus, Loki, InfluxDB, log-based & metric-based alerting
                </p>
                <p>
                  <strong className="text-slate-200 print:text-black">Blockchain:</strong> RPC nodes, Validators, Cross-chain infra
                </p>
              </div>
            </section>

            <section aria-labelledby="contact-heading">
              <h2
                id="contact-heading"
                className="text-lg font-bold text-slate-50 print:text-black"
              >
                Contact Information
              </h2>
              <div className="mt-1 h-px w-full bg-slate-700 print:bg-slate-300" />
              <div className="mt-4 space-y-1 text-sm text-slate-300 print:text-black">
                <p>
                  <strong className="text-slate-200 print:text-black">
                    Email:
                  </strong>{" "}
                  jayanth2k2@gmail.com
                </p>
                <p>
                  <strong className="text-slate-200 print:text-black">
                    LinkedIn:
                  </strong>{" "}
                  linkedin.com/in/jayanth-gb
                </p>
                <p>
                  <strong className="text-slate-200 print:text-black">
                    Portfolio:
                  </strong>{" "}
                  <a
                    href="https://jayanthgb.vercel.app/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-sky-400 underline hover:text-sky-300 print:text-black print:no-underline"
                  >
                    jayanthgb.vercel.app
                  </a>
                </p>
              </div>
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}
