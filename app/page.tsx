import { KEY_ACHIEVEMENTS, PROFESSIONAL_SUMMARY } from "@/lib/cv-content";

const sections = {
  experience: "experience",
  cv: "cv",
  contact: "contact",
};

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),transparent_55%),radial-gradient(circle_at_bottom,_rgba(16,185,129,0.16),transparent_55%)]" />
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-sky-500/50 bg-slate-900/70 shadow-sm shadow-sky-900/60">
              <div className="absolute inset-0 rounded-full border border-sky-500/20 logo-orbit" />
              <span className="text-xs font-semibold tracking-wide text-sky-100">
                JG
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-slate-400">
                Portfolio
              </span>
              <span className="text-sm font-semibold text-slate-100">
                Jayanth G B
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <nav className="hidden gap-6 text-sm text-slate-300 sm:flex">
              <a href="#hero" className="hover:text-sky-400">
                Overview
              </a>
              <a href="#process" className="hover:text-sky-400">
                Process
              </a>
              <a href="#summary" className="hover:text-sky-400">
                Summary
              </a>
              <a href="#stack" className="hover:text-sky-400">
                Skills
              </a>
              <a href="#experience" className="hover:text-sky-400">
                Experience
              </a>
              <a href="#education" className="hover:text-sky-400">
                Education
              </a>
              <a href="/cv" className="hover:text-sky-400">
                CV
              </a>
              <a href="#contact" className="hover:text-sky-400">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Hero */}
        <section
          id="hero"
          className="animate-fade-in-up"
        >
          <div className="mb-6">
            <p className="mb-6 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              Introduction
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl lg:text-6xl">
              I'm{" "}
              <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                Jayanth G B
              </span>
            </h1>
          </div>
          <div className="mb-8 max-w-3xl space-y-4">
            <p className="text-lg leading-relaxed text-slate-200 sm:text-xl">
              DevOps / Site Reliability Engineer (Blockchain Infrastructure) building scalable RPC platforms, multi-cloud automation (GCP & DigitalOcean), Kubernetes workloads, monitoring systems, and FinOps optimization.
            </p>
            <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
              I design, deploy, and optimize high-availability Full Node and RPC infrastructure across multi-cloud environments, reducing operational overhead and improving reliability.
            </p>
            <div className="mt-6 rounded-lg border border-slate-700/80 bg-slate-900/50 p-4">
              <p className="text-sm font-medium leading-relaxed text-slate-200 sm:text-base">
                {PROFESSIONAL_SUMMARY}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              href={`#${sections.experience}`}
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-8 py-3 text-sm font-medium text-slate-950 shadow-sm transition hover:bg-sky-400"
            >
              View Experience
            </a>
            <a
              href={`#${sections.contact}`}
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-8 py-3 text-sm font-medium text-slate-100 transition hover:border-sky-500 hover:text-sky-300"
            >
              Contact
            </a>
          </div>
        </section>

        {/* Process Section */}
        <section id="process">
          <div className="mb-8">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              My Infrastructure Process
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Process is Everything
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-500/50 bg-sky-500/10 text-sm font-semibold text-sky-300">
                  1
                </span>
                <h3 className="text-base font-semibold text-slate-50">
                  Understand Requirements
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                I start by analyzing workload requirements, scalability needs, and cost constraints to define clear infrastructure goals and architecture direction.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/50 bg-emerald-500/10 text-sm font-semibold text-emerald-300">
                  2
                </span>
                <h3 className="text-base font-semibold text-slate-50">
                  Design & Provision
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                I translate requirements into declarative infrastructure using Terraform & Ansible, ensuring repeatable, version-controlled deployments.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-500/50 bg-amber-500/10 text-sm font-semibold text-amber-300">
                  3
                </span>
                <h3 className="text-base font-semibold text-slate-50">
                  Monitor & Optimize
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                Through Grafana dashboards, alerting, and FinOps analysis, I continuously monitor performance and optimize for reliability and cost.
              </p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-500/50 bg-violet-500/10 text-sm font-semibold text-violet-300">
                  4
                </span>
                <h3 className="text-base font-semibold text-slate-50">
                  Iterate & Scale
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                I refine infrastructure based on metrics, user feedback, and changing requirements, ensuring systems scale efficiently and remain maintainable.
              </p>
            </div>
          </div>
        </section>

        {/* Professional Summary */}
        <section id="summary">
          <div className="mb-8">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              About My Work
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Professional Summary
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                Blockchain DevOps Engineer focused on designing and operating resilient,
                observable, and cost-efficient infrastructure for high-throughput
                blockchain workloads and production RPC systems.
              </p>
            </div>
            <div className="grid gap-3 text-sm text-slate-200 sm:grid-cols-2">
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>Blockchain infrastructure: RPC endpoints & validator nodes</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>Kubernetes-based deployments for scalable node fleets</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>
                  Terraform, Ansible, YAML, and Git-backed automation for repeatable infra
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-400" />
                <span>Linux (Ubuntu) servers and production on-call / incident response</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Monitoring, Grafana dashboards & alerting pipelines aligned to SLOs</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>FinOps initiatives to optimize infra cost & usage with measurable savings</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>
                  Multi-cloud & bare metal (GCP, DigitalOcean, Latitude.sh; AWS familiar)
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Open-source tools and managed services to extend capabilities and optimize costs</span>
              </li>
            </ul>
            </div>
          </div>
        </section>

        {/* Key achievements — mirrors /cv for ATS-style highlights */}
        <section id="achievements">
          <div className="mb-8">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              Impact
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Key Achievements
            </h2>
          </div>
          <ul className="max-w-3xl space-y-2 rounded-xl border border-slate-800 bg-slate-950/40 p-6 text-sm text-slate-300 sm:text-base">
            {KEY_ACHIEVEMENTS.map((item, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Technical Stack */}
        <section id="stack">
          <div className="mb-8">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              What and How
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Skills & Tools
            </h2>
            <p className="mt-3 text-base text-slate-300">
              A focused toolset for high-availability blockchain and
              multi-cloud infrastructure.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <TechCard
              title="Cloud & Bare Metal Platforms"
              items={[
                "GCP",
                "DigitalOcean",
                "Latitude.sh (bare metal)",
                "AWS (familiar)",
              ]}
            />
            <TechCard
              title="Operating Systems"
              items={["Linux", "Ubuntu"]}
            />
            <TechCard
              title="Containerization & Orchestration"
              items={["Docker", "Kubernetes (CronJobs, Services, LoadBalancers, monitoring stack)"]}
            />
            <TechCard
              title="Infrastructure as Code & Scripting"
              items={["Terraform", "Ansible", "Bash", "Python", "YAML"]}
            />
            <TechCard
              title="CI/CD & Version Control"
              items={["Jenkins", "GitHub Actions", "Cloud Build", "Git"]}
            />
            <TechCard
              title="Monitoring & Observability"
              items={[
                "Grafana",
                "Prometheus",
                "Loki",
                "InfluxDB",
                "Log & metric-based alerting",
              ]}
            />
            <TechCard
              title="Messaging & integration"
              items={["RabbitMQ"]}
            />
            <TechCard
              title="Identity, Access & Security"
              items={[
                "IAM",
                "SSO",
                "GCP Security Command Center (SCC)",
                "Security hardening",
              ]}
            />
            <TechCard
              title="Blockchain"
              items={["RPC nodes", "Validators", "Cross-chain infra"]}
            />
            <TechCard
              title="Collaboration & leadership"
              items={[
                "Incident leadership",
                "Cross-functional collaboration",
                "Communication under pressure",
              ]}
            />
          </div>
        </section>

        {/* Professional Experience */}
        <section id={sections.experience}>
          <div className="mb-8">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              What I'm Proud Of
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Professional Experience
            </h2>
          </div>
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-5">
              <p className="mb-2 text-xs font-mono uppercase tracking-[0.25em] text-slate-400">
                Production Problems I Solved
              </p>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1 text-sm text-slate-300">
                  <p className="font-semibold text-slate-100">
                    Hardening Alerting for Multi-chain RPC Nodes
                  </p>
                  <p className="text-xs text-slate-400">
                    Problem: Frequent false positives and inconsistent notifications from log-based alerts across multiple RPC full nodes (Ethereum, Arbitrum, etc.).
                  </p>
                  <p>
                    Action: Standardized alert policies, tuned thresholds per chain, and added health/latency checks for RPC and validator nodes; dockerized supporting services and deployed them on Kubernetes with metrics and logs wired into Grafana and alerting.
                  </p>
                  <p className="text-xs text-emerald-400">
                    Result: Reduced noisy alerts by ~70%, made on-call alerts actionable, and improved signal for real production incidents.
                  </p>
                </div>
                <div className="space-y-1 text-sm text-slate-300">
                  <p className="font-semibold text-slate-100">
                    Making Infra Costs Visible in One Place
                  </p>
                  <p className="text-xs text-slate-400">
                    Problem: Hard to see which RPC, validator, and backend workloads were driving overall cloud spend across providers.
                  </p>
                  <p>
                    Action: Created a customized FinOps dashboard aggregating GCP and DigitalOcean costs by service, environment, and component so the entire infrastructure footprint could be viewed in a single place.
                  </p>
                  <p className="text-xs text-emerald-400">
                    Result: Enabled data-driven right-sizing and helped achieve ~70% infra cost reduction while keeping reliability goals intact.
                  </p>
                </div>
              </div>
            </div>
            <ExperienceItem
              role="DevOps Engineer (Blockchain)"
              company="Supra"
              timeframe="Oct 2025 – Present"
              bullets={[
                "Designed and operated 100+ validator nodes and 50+ RPC endpoints across multi-cloud and bare-metal platforms (GCP, DigitalOcean, Latitude.sh), maintaining approximately 95–99% uptime with high-availability, load balancing, and failover.",
                "Provisioned Linux (Ubuntu) and cloud infrastructure across GCP and DigitalOcean; implemented Grafana- and Prometheus-based monitoring, reducing MTTR by 40%, cutting false positives by ~30%, and improving SLO/SLA visibility.",
                "Standardized alert policies across multi-chain RPC nodes (Ethereum, Arbitrum), reducing noisy alerts by ~70% and improving on-call signal quality.",
                "Automated infrastructure with Terraform, Ansible, and YAML-defined configuration; streamlined Git-centric CI/CD (Jenkins, GitHub Actions, Cloud Build).",
                "Participated in production on-call and incident management; led cross-functional incident response on P1/P2 events with blockchain and backend teams.",
                "Owned end-to-end DevOps for Supranova.ai cross-chain services as the sole DevOps engineer—releases, reliability, and production operations.",
                "Deployed Kubernetes workloads (CronJobs, internal apps, observability stack—Prometheus, Grafana, Loki, InfluxDB, RabbitMQ); configured LoadBalancers and metrics exporters for scalable RPC infrastructure.",
                "Built a unified FinOps dashboard aggregating GCP and DigitalOcean costs by service, environment, and component—enabling data-driven right-sizing and supporting ~70% infrastructure cost optimization.",
              ]}
            />
            <ExperienceItem
              role="Associate DevOps Engineer (Blockchain)"
              company="Supra"
              timeframe="Mar 2024 – Sep 2025"
              bullets={[
                "Supported Git-based releases and DevOps workflows for Supranova.ai with a focus on safe rollouts and observability.",
                "Deployed and maintained Full Node and RPC infrastructure on Linux (Ubuntu) across GCP, DigitalOcean, and Latitude.sh.",
                "Contributed to high-availability and load balancer configuration for validator and RPC endpoints.",
                "Built Grafana dashboards; helped implement Prometheus- and log-based alerting for SRE-style observability.",
                "Contributed to Terraform, Ansible, and YAML-driven automation; assisted with CI/CD (Jenkins, GitHub Actions).",
                "Supported FinOps and cost-tracking; helped document runbooks and on-call procedures.",
                "Analysed GCP SCC findings and partnered on remediation to harden production environments.",
              ]}
            />
          </div>
        </section>

        {/* Education */}
        <section id="education">
          <div className="mb-6">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              Background
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Education
            </h2>
          </div>
          <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-base font-semibold text-slate-100 sm:text-lg">
                Bachelor of Engineering – Robotics and Automation
              </p>
              <p className="text-sm text-slate-400">Nov 2020 – May 2024</p>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              United Institute of Technology
            </p>
          </div>
        </section>

        {/* Resume / CV link */}
        <section id={sections.cv} className="max-w-2xl">
          <div className="mb-6">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              Full resume
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              CV / Resume
            </h2>
            <p className="mt-3 text-base text-slate-300">
              View or share my full CV in a single-column, print-friendly layout.
            </p>
          </div>
          <a
            href="/cv"
            className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900/60 px-8 py-3 text-sm font-medium text-slate-100 transition hover:border-sky-500 hover:text-sky-300"
          >
            View full CV →
          </a>
        </section>

        {/* Contact */}
        <section id={sections.contact}>
          <div className="mb-8">
            <p className="mb-2 text-sm font-mono uppercase tracking-[0.3em] text-slate-400">
              To Get In Touch
            </p>
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl">
              Contact Me
            </h2>
            <p className="mt-3 text-base text-slate-300">
              For opportunities, collaborations, or infrastructure discussions,
              feel free to reach out.
            </p>
          </div>
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-xs font-mono uppercase tracking-wide text-slate-400">
                Email
              </p>
              <a
                href="mailto:jayanth2k2@gmail.com"
                className="text-base text-sky-400 transition hover:text-sky-300"
              >
                jayanth2k2@gmail.com
              </a>
            </div>
            <div>
              <p className="mb-2 text-xs font-mono uppercase tracking-wide text-slate-400">
                LinkedIn
              </p>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-base text-sky-400 transition hover:text-sky-300"
              >
                linkedin.com/in/jayanth-gb
              </a>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

type TechCardProps = {
  title: string;
  items: string[];
};

function TechCard({ title, items }: TechCardProps) {
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4 transition-transform duration-200 hover:-translate-y-1 hover:border-sky-500/60 hover:bg-slate-900/80">
      <h3 className="text-sm font-semibold text-slate-100">{title}</h3>
      <ul className="space-y-1 text-xs text-slate-300 sm:text-sm">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-2">
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

type ExperienceItemProps = {
  role: string;
  company: string;
  timeframe: string;
  bullets: string[];
};

function ExperienceItem({
  role,
  company,
  timeframe,
  bullets,
}: ExperienceItemProps) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 shadow-md shadow-slate-950/40 transition-transform duration-200 hover:-translate-y-1 hover:border-sky-500/60 sm:p-5">
      <header className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h3 className="text-sm font-semibold text-slate-50 sm:text-base">
            {role}
          </h3>
          <p className="text-xs text-slate-400 sm:text-sm">{company}</p>
        </div>
        <p className="text-xs text-slate-500">{timeframe}</p>
      </header>
      <ul className="mt-3 space-y-2 text-xs text-slate-300 sm:text-sm">
        {bullets.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1 h-1 w-3 rounded-full bg-sky-400" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
type ArchitectureNodeProps = {
  label: string;
  accent: "sky" | "violet" | "emerald" | "amber" | "rose";
};

// Architecture section removed

