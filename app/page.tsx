const sections = {
  experience: "experience",
  contact: "contact",
};

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors duration-300">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),transparent_55%),radial-gradient(circle_at_bottom,_rgba(16,185,129,0.16),transparent_55%)]" />
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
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
              <a href="#summary" className="hover:text-sky-400">
                Profile
              </a>
              <a href="#stack" className="hover:text-sky-400">
                Tech Stack
              </a>
              <a href="#experience" className="hover:text-sky-400">
                Experience
              </a>
              <a href="#architecture" className="hover:text-sky-400">
                Architecture
              </a>
              <a href="#education" className="hover:text-sky-400">
                Education
              </a>
              <a href="#contact" className="hover:text-sky-400">
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-20 px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {/* Hero */}
        <section
          id="hero"
          className="grid gap-10 rounded-2xl border border-slate-800 bg-gradient-to-b from-slate-900/80 via-slate-950 to-slate-950/80 p-6 shadow-xl shadow-slate-950/40 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-center sm:p-8 animate-fade-in-up"
        >
          <div>
            <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-slate-400">
              Blockchain DevOps Engineer
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-50 sm:text-4xl lg:text-5xl">
              Jayanth{" "}
              <span className="bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                G B
              </span>
            </h1>
            <p className="mt-2 text-sm font-medium text-slate-200 sm:text-base">
              Supra - DevOps Engineer (Blockchain) | RPC &amp; Full Node Infrastructure | SSO | Kubernetes • Terraform • Ansible | Multi-Cloud (GCP, DigitalOcean) | FinOps
            </p>
            <p className="mt-4 max-w-xl text-sm text-slate-300 sm:text-base">
              I design, deploy, and optimize high-availability Full Node and RPC
              infrastructure across multi-cloud environments.
            </p>
            <div className="mt-6 inline-flex items-center rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 sm:text-sm">
              Focus: Reliability · Cost-efficiency · Observability
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`#${sections.experience}`}
                className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-2 text-sm font-medium text-slate-950 shadow-sm transition hover:bg-sky-400"
              >
                View Experience
              </a>
              <a
                href={`#${sections.contact}`}
                className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-2 text-sm font-medium text-slate-100 transition hover:border-sky-500 hover:text-sky-300"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border border-slate-700 bg-slate-900/70 p-5 text-xs text-slate-300 shadow-lg shadow-slate-950/60 sm:text-sm">
            <h2 className="text-sm font-semibold text-slate-100">
              At a glance
            </h2>
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-slate-400">
                  Focus
                </dt>
                <dd>Blockchain infrastructure, RPC & Validators</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-slate-400">
                  Platforms
                </dt>
                <dd>GCP, DigitalOcean, multi-cloud</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-slate-400">
                  Tooling
                </dt>
                <dd>Kubernetes, Docker, Terraform, Ansible</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wide text-slate-400">
                  Observability
                </dt>
                <dd>Grafana, alerting, FinOps initiatives</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Key Highlights for Recruiters */}
        <section className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-5 shadow-lg shadow-slate-950/40 sm:grid-cols-3 sm:p-6">
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-slate-400">
              What I deliver
            </p>
            <p className="text-sm font-semibold text-slate-50">
              Production-ready blockchain platforms
            </p>
            <p className="text-xs text-slate-300 sm:text-sm">
              Design and operate reliable Full Node &amp; RPC stacks that can handle
              real traffic, on-call demands, and upgrades.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-slate-400">
              Strengths
            </p>
            <p className="text-sm font-semibold text-slate-50">
              Kubernetes · IaC · Observability
            </p>
            <p className="text-xs text-slate-300 sm:text-sm">
              Kubernetes, Terraform, Ansible, and Grafana to keep infra declarative,
              observable, and easy to iterate on.
            </p>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-[0.25em] text-slate-400">
              Value
            </p>
            <p className="text-sm font-semibold text-slate-50">
              Reliability with cost-awareness
            </p>
            <p className="text-xs text-slate-300 sm:text-sm">
              Balance uptime, performance, and cloud spend through FinOps-driven
              decisions and data-backed monitoring.
            </p>
          </div>
        </section>

        {/* Professional Summary */}
        <section
          id="summary"
          className="grid gap-8 rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-950/40 sm:p-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
        >
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-slate-50">
                Professional Summary
              </h2>
              <span className="h-px flex-1 bg-gradient-to-r from-sky-500/60 to-transparent" />
            </div>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              Blockchain DevOps Engineer focused on building resilient,
              observable, and cost-efficient infrastructure for high-throughput
              blockchain workloads.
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
                <span>Terraform & Ansible automation for repeatable infra</span>
              </li>
            </ul>
            <ul className="space-y-2">
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Monitoring, Grafana dashboards & alerting pipelines</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>FinOps initiatives to optimize infra cost & usage</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span>Multi-cloud deployments across GCP & DigitalOcean</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Technical Stack */}
        <section
          id="stack"
          className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-950/40 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-lg font-semibold text-slate-50">
                  Technical Stack
                </h2>
                <span className="h-px flex-1 bg-gradient-to-r from-emerald-500/60 to-transparent" />
              </div>
              <p className="mt-2 text-sm text-slate-300">
                A focused toolset for high-availability blockchain and
                multi-cloud infrastructure.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <TechCard
              title="Cloud"
              items={["GCP", "DigitalOcean", "Multi-cloud design"]}
            />
            <TechCard
              title="Containers"
              items={["Docker", "Kubernetes", "Helm-based workflows"]}
            />
            <TechCard
              title="Infrastructure as Code"
              items={["Terraform", "Ansible", "Immutable infra patterns"]}
            />
            <TechCard
              title="Monitoring"
              items={["Grafana", "Uptime monitoring", "Log/metric alerting"]}
            />
            <TechCard
              title="Automation"
              items={["CI/CD pipelines", "CronJobs", "Operational runbooks"]}
            />
            <TechCard
              title="Blockchain"
              items={[
                "RPC Nodes",
                "Validators",
                "Cross-chain services (Supranova.ai)",
              ]}
            />
          </div>
        </section>

        {/* Professional Experience */}
        <section
          id={sections.experience}
          className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-950/40 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-slate-50">
              Professional Experience
            </h2>
            <span className="h-px flex-1 bg-gradient-to-r from-sky-500/60 to-transparent" />
          </div>
          <div className="mt-6 space-y-6">
            <ExperienceItem
              role="DevOps Engineer (Blockchain)"
              company="Supra"
              timeframe="Present"
              bullets={[
                "Designed and managed Full Node & RPC infrastructure for production blockchain workloads.",
                "Architected high-availability validator systems with redundancy and failover.",
                "Built monitoring, dashboards, and alerting for node health, latency, and throughput.",
                "Automated infrastructure provisioning with Terraform & Ansible.",
                "Contributed to FinOps initiatives to control and optimize infrastructure spend.",
              ]}
            />
            <ExperienceItem
              role="Associate DevOps Engineer"
              company="Supra"
              timeframe="Previous"
              bullets={[
                "Supported blockchain node deployments and environment provisioning.",
                "Assisted with CI/CD pipelines and configuration management.",
                "Contributed to improving observability and logging practices.",
                "Helped document operational runbooks and on-call procedures.",
              ]}
            />
          </div>
        </section>

        {/* Architecture */}
        <section
          id="architecture"
          className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-950/40 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-slate-50">
              Reference Architecture
            </h2>
            <span className="h-px flex-1 bg-gradient-to-r from-amber-400/60 to-transparent" />
          </div>
          <p className="mt-2 text-sm text-slate-300">
            A simplified view of how users interact with resilient RPC
            infrastructure and how observability is built in.
          </p>
          <div className="mt-6 overflow-x-auto">
            <div className="flex min-w-max items-center gap-3 text-xs sm:text-sm">
              <ArchitectureNode label="User" accent="sky" />
              <ArchitectureArrow />
              <ArchitectureNode label="Load Balancer" accent="violet" />
              <ArchitectureArrow />
              <ArchitectureNode label="RPC Nodes" accent="emerald" />
              <ArchitectureArrow />
              <ArchitectureNode label="Monitoring" accent="amber" />
              <ArchitectureArrow />
              <ArchitectureNode label="Alerting" accent="rose" />
            </div>
          </div>
          <ul className="mt-4 grid gap-3 text-xs text-slate-300 sm:text-sm md:grid-cols-3">
            <li className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <p className="font-medium text-slate-100">Resilience</p>
              <p className="mt-1">
                Load-balanced RPC endpoints with health checks and failover.
              </p>
            </li>
            <li className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <p className="font-medium text-slate-100">Observability</p>
              <p className="mt-1">
                Metrics, logs, and traces feeding into dashboards and on-call
                alerts.
              </p>
            </li>
            <li className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <p className="font-medium text-slate-100">Automation</p>
              <p className="mt-1">
                Declarative infra with Terraform & Ansible, integrated with
                CI/CD.
              </p>
            </li>
          </ul>
        </section>

        {/* Education */}
        <section
          id="education"
          className="rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-950/40 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-slate-50">Education</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-slate-500/60 to-transparent" />
          </div>
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/40 p-4 sm:p-5">
            <p className="text-sm font-semibold text-slate-100 sm:text-base">
              Bachelor of Technology – Mechanical Engineering
            </p>
            <p className="mt-1 text-sm text-slate-300">
              United Institute of Technology
            </p>
          </div>
        </section>

        {/* Contact */}
        <section
          id={sections.contact}
          className="mb-8 rounded-2xl border border-slate-800 bg-slate-950/60 p-6 shadow-lg shadow-slate-950/40 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-semibold text-slate-50">Contact</h2>
            <span className="h-px flex-1 bg-gradient-to-r from-sky-500/60 to-transparent" />
          </div>
          <p className="mt-2 text-sm text-slate-300">
            For opportunities, collaborations, or infrastructure discussions,
            feel free to reach out.
          </p>
          <div className="mt-4 max-w-md space-y-3 text-sm text-slate-200">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Email
              </p>
              <a
                href="mailto:jayanth2k2@gmail.com"
                className="text-sky-400 hover:text-sky-300"
              >
                jayanth2k2@gmail.com
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">
                LinkedIn
              </p>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 hover:text-sky-300"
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
          <li key={item}>{item}</li>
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

function ArchitectureNode({ label, accent }: ArchitectureNodeProps) {
  const accentMap: Record<ArchitectureNodeProps["accent"], string> = {
    sky: "from-sky-500/20 to-sky-400/10 border-sky-500/40",
    violet: "from-violet-500/20 to-violet-400/10 border-violet-500/40",
    emerald: "from-emerald-500/20 to-emerald-400/10 border-emerald-500/40",
    amber: "from-amber-500/20 to-amber-400/10 border-amber-500/40",
    rose: "from-rose-500/20 to-rose-400/10 border-rose-500/40",
  };

  return (
    <div
      className={`rounded-xl border bg-gradient-to-br px-4 py-3 text-center text-xs font-medium text-slate-100 shadow-sm ${accentMap[accent]}`}
    >
      {label}
    </div>
  );
}

function ArchitectureArrow() {
  return (
    <div className="flex items-center justify-center text-slate-500">
      <span className="text-lg">→</span>
    </div>
  );
}
