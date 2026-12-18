/**
 * Single source of truth for resume content — CV page, PDF, DOCX, and portfolio stay aligned.
 * Section order (ATS / DevOps guide): Name & Contact → Summary → Key Achievements →
 * Experience → Skills → Education.
 */
export const CV_NAME = "Jayanth G B";

/** One public title everywhere (hero, /cv, JSON-LD). Blockchain is the domain, not the title. */
export const CV_JOB_TITLE = "DevOps / Site Reliability Engineer";

/** Professional experience since Mar 2024 (Supra). Update when it crosses the next half-year. */
export const YEARS_EXPERIENCE = "2.5+ years";

export const CV_LOCATION = "Coimbatore, India";

/** Broader title for ATS PDF/DOCX — targets general DevOps/SRE roles outside web3. */
export const CV_RESUME_TITLE =
  "DevOps / Site Reliability Engineer — Kubernetes, Multi-cloud & Observability";

export const CV_LOCATION_LINE =
  "Coimbatore, Tamil Nadu, India · +91-9952910324 · Open to full-time, contract & freelance · Remote or hybrid";

export const CV_PHONE = "+91-9952910324";

/** Canonical site URL. Change here when moving to a custom domain. */
export const SITE_URL = "https://jayanthgb.vercel.app";

/** Copy to your LinkedIn headline to match ATS resume messaging. */
export const LINKEDIN_HEADLINE =
  "DevOps / SRE · Kubernetes & Multi-cloud · 100+ nodes · 95–99% uptime · Grafana · Terraform · On-call · Open to full-time, contract & freelance";

/** Hero badge + contact availability — full-time, contract, freelance. */
export const AVAILABILITY_TAG =
  "Open to full-time · contract · freelance";

/** The three ways to work together, shown as badges in the hero. */
export const WORK_MODES = ["Full-time", "Contract", "Freelance"] as const;

export const AVAILABILITY_DETAIL =
  "DevOps / SRE roles — remote or hybrid · IST (UTC+5:30)";

export const CV_CONTACT = {
  email: "jayanth2k2@gmail.com",
  phone: CV_PHONE,
  linkedin: {
    url: "https://www.linkedin.com/in/jayanthgb/",
    label: "linkedin.com/in/jayanthgb",
    path: "linkedin.com/in/jayanthgb",
  },
  portfolio: {
    url: `${SITE_URL}/`,
    label: "jayanthgb.vercel.app",
    host: "jayanthgb.vercel.app",
  },
  github: {
    url: "https://github.com/Jayanth1308",
    label: "github.com/Jayanth1308",
    path: "github.com/Jayanth1308",
  },
  medium: {
    url: "https://medium.com/@jayanth2k2",
    label: "Medium: @jayanth2k2",
    path: "medium.com/@jayanth2k2",
  },
  /** 30-min intro call — Cal.com (https://cal.com/jayanth-au87kx) */
  calendly: {
    url: "https://cal.com/jayanth-au87kx/30min",
    label: "Book a 30-min call",
    path: "cal.com/jayanth-au87kx/30min",
    duration: "30 min",
  },
} as const;

/** Writing shown on the portfolio. Newest first. */
export const BLOG_POSTS = [
  {
    title:
      "Kubernetes 1.38 Is Out: What a DevOps Engineer Should Check Before Upgrading",
    url: "https://medium.com/@jayanth2k2/kubernetes-1-38-is-out-what-a-devops-engineer-should-check-before-upgrading-48f6e44c9422",
    platform: "Medium",
    label: "Dec 2026",
    excerpt:
      "What changed in v1.38, “The Lotus of the Heart”: Pod-level resources, kubectl on WebSockets and streaming lists, plus a five-point checklist of what can break before you upgrade.",
  },
  {
    title:
      "Post-Quantum for DevOps Engineers: What to Change in TLS, SSH and Your Node Fleet",
    url: "https://medium.com/@jayanth2k2/post-quantum-for-devops-engineers-what-to-change-in-tls-ssh-and-your-node-fleet-4da2c197ab88",
    platform: "Medium",
    label: "Dec 2026",
    excerpt:
      "Quantum-safe encryption already ships in OpenSSL and OpenSSH. A practical checklist for infrastructure teams: hybrid TLS, SSH baselines, key inventory, and capacity for bigger signatures.",
  },
  {
    title: "5 DevOps Concepts I Wish Someone Had Explained to Me Like This",
    url: "https://medium.com/@jayanth2k2/5-devops-concepts-i-wish-someone-had-explained-to-me-like-this-09a4af13965e",
    platform: "Medium",
    label: "Oct 2026",
    excerpt:
      "Five fundamentals explained with everyday analogies — for the point where a definition is clear and the system still isn’t.",
  },
  {
    title:
      "My DevOps Journey: From Robotics to Running Production Kubernetes Workloads",
    url: "https://medium.com/@jayanth2k2/my-devops-journey-from-robotics-to-running-production-kubernetes-workloads-956d98b08c30",
    platform: "Medium",
    label: "Journey",
    excerpt:
      "How I moved from robotics into DevOps and SRE — learning Linux, Kubernetes, and what it takes to run production workloads at scale.",
  },
] as const;

/** Opening line on the portfolio. Metrics stay in the stat row, not in this sentence. */
export const HERO_LEAD =
  "I run the infrastructure production depends on.";

export const HERO_SUPPORT =
  "Validator, RPC, and full-node fleets on 11 chains, mainnet and testnet, across GCP, DigitalOcean, and bare metal. Kubernetes, Terraform, and on-call, with Grafana in front of the SLO.";

/** Portfolio summary blurb. */
export const PORTFOLIO_SUMMARY =
  "DevOps / SRE engineer with 2.5+ years running production blockchain infrastructure — validator and RPC fleets, cross-chain services, and the automation, observability, and cost controls around them.";

/**
 * Hero status panel. Every figure here is also in the resume bullets; this is the
 * one place on the home page they are shown together.
 */
export const HERO_FLEET = {
  headline: [
    { label: "Validator nodes", value: "100+" },
    { label: "RPC endpoints", value: "50+" },
    { label: "Uptime", value: "95–99%" },
    { label: "MTTR", value: "−40%" },
  ],
  rows: [
    { key: "chains", value: "Ethereum · Arbitrum · Polygon · Avalanche · Base · Linea · Blast · XDC · NeoX · Hedera · Aptos" },
    { key: "full nodes", value: "Mainnet and testnet for every chain above" },
    { key: "runs on", value: "GCP · DigitalOcean · Latitude.sh bare metal" },
    { key: "alerting", value: "~70% less noise, per-chain thresholds" },
    { key: "secrets", value: "HashiCorp Vault, one service per deployment" },
    { key: "on-call", value: "Leads P1/P2 response and RCA" },
  ],
} as const;

/**
 * Fixed-scope engagements for contract and freelance work. Each one is the same
 * work as a case study, with a public example repository as evidence. No prices:
 * scope and rate are agreed on a call.
 */
export const SERVICES = [
  {
    title: "RPC & validator reliability review",
    for: "Teams running their own nodes who get paged for the wrong things, or miss the right ones.",
    deliverables: [
      "Alert audit per chain: what pages, what tickets, what is noise",
      "Per-chain thresholds, routing and inhibition as code",
      "Runbooks for the alerts that page",
      "Grafana dashboard for fleet capacity, head lag and latency",
    ],
    caseStudy: "rpc-alerting",
    example: "alert-policies",
  },
  {
    title: "Cloud & bare-metal cost review",
    for: "Teams with spend across GCP, DigitalOcean and bare metal and no single view of it.",
    deliverables: [
      "Cost by service, environment and component across providers",
      "A list of what has no owner, and the labels or rules to fix it",
      "Right-sizing candidates from p95 utilisation, not averages",
      "A monthly report that runs itself",
    ],
    caseStudy: "finops",
    example: "infra-cost",
  },
  {
    title: "Kubernetes & cloud security baseline",
    for: "Teams moving off shared pods and secrets in env vars before an audit or a launch.",
    deliverables: [
      "Secrets moved into Vault, one identity and policy per service",
      "Restricted pods, default-deny network, PDB and autoscaling",
      "A read-only scan of GCP and DigitalOcean findings, tracked to a fix",
      "Policy tests in CI so the baseline stays in place",
    ],
    caseStudy: "security-hardening",
    example: "service-baseline",
  },
] as const;

/** Full summary for /cv. Facts only; every number also appears in KEY_ACHIEVEMENTS. */
export const PROFESSIONAL_SUMMARY =
  "DevOps / Site Reliability Engineer with 2.5+ years of production ownership of blockchain infrastructure on Linux across GCP, DigitalOcean, and Latitude.sh bare metal (AWS familiar). " +
  "Operates 100+ validator nodes and 50+ RPC endpoints at 95–99% uptime, and cut MTTR by 40% and multi-chain alert noise by ~70% by standardizing Grafana, Prometheus, and Alertmanager. " +
  "Builds with Kubernetes, Terraform, Ansible, and Git-based CI/CD (Jenkins, GitHub Actions, Cloud Build); secures with HashiCorp Vault, IAM, and SSO. " +
  "Leads P1/P2 incident response and RCA with blockchain and backend teams, and gives the whole infrastructure an AI-assisted FinOps cost view for right-sizing.";

/** One-page ATS summary — broad DevOps/SRE framing, blockchain as the domain. */
export const PROFESSIONAL_SUMMARY_RESUME =
  "DevOps / SRE (Kubernetes, Terraform, GCP) with 2.5+ years of production ownership of multi-cloud infrastructure (GCP, DigitalOcean, bare metal; AWS familiar). " +
  "Operates 100+ validator nodes and 50+ RPC endpoints at 95–99% uptime with Grafana, Prometheus, and Alertmanager observability. " +
  "Experienced in Infrastructure as Code, CI/CD (Jenkins, GitHub Actions, Cloud Build), GitOps (ArgoCD), HashiCorp Vault, IAM/SSO, P1/P2 incident leadership, and FinOps cost visibility.";

export const CORE_COMPETENCIES =
  "High Availability · SRE · On-call & incident management · Incident leadership · Cross-functional collaboration · Infrastructure automation · Observability · FinOps · Distributed systems · Linux (Ubuntu) · Kubernetes · HashiCorp Vault · Multi-chain RPC · Git · YAML";

export const CORE_COMPETENCIES_RESUME =
  "High Availability · SRE · On-call · Kubernetes · Terraform · Ansible · Observability · FinOps · CI/CD · Multi-cloud";

/** Highlight metrics up front — ordered by what a hiring manager scans for first. */
export const KEY_ACHIEVEMENTS = [
  "95–99% uptime across 100+ validator nodes and 50+ RPC endpoints on GCP, DigitalOcean, and bare metal.",
  "40% lower MTTR by standardizing Grafana, Prometheus, and Alertmanager alerting, dashboards, and log/metric pipelines across 50+ RPC endpoints.",
  "~70% less alert noise on multi-chain RPC (Ethereum, Arbitrum) through per-chain thresholds and endpoint-level health and latency checks.",
  "Led the move from multi-container pods to single-service Kubernetes deployments with HashiCorp Vault secrets — better fault isolation, per-service scaling and rollbacks.",
  "Built an AI-assisted FinOps dashboard for the whole infrastructure, breaking cost down by service, environment, and component for right-sizing.",
] as const;

/* The one-page PDF/DOCX has no separate achievements block: the summary and the experience
   bullets already carry these numbers, and repeating them three times costs the page. */

export type CvWorkExperience = {
  company: string;
  dateRange: string;
  role: string;
  bullets: string[];
};

export const WORK_EXPERIENCE: CvWorkExperience[] = [
  {
    company: "Supra",
    dateRange: "Oct 2025 – Present",
    role: "DevOps Engineer (Blockchain)",
    bullets: [
      "Operate 100+ validator nodes and 50+ RPC endpoints across GCP, DigitalOcean, and Latitude.sh bare metal at 95–99% uptime, with high availability, load balancing, and failover.",
      "Cut MTTR by 40% and false positives by ~30% with Grafana, Prometheus, and Alertmanager monitoring and SLO/SLA dashboards across 50+ endpoints.",
      "Standardized multi-chain RPC alerting (Ethereum, Arbitrum) with per-chain thresholds and health/latency checks, reducing noisy alerts by ~70%.",
      "Led the migration from multi-container pods to single-service Kubernetes deployments and integrated HashiCorp Vault for centralized secrets, improving fault isolation, scaling, and per-service observability.",
      "Automate provisioning and configuration with Terraform, Ansible, and YAML; run Git-based CI/CD on Jenkins, GitHub Actions, and Cloud Build.",
      "Stood up a single-node Move VM and EVM network through a fully automated Ansible and Jenkins pipeline, with Grafana monitoring from first boot.",
      "Hardened ephemeral GitHub Actions runners: refreshed images, fixed unexpected shutdowns during self-update, and added Prometheus/Grafana monitoring and a canary rollout.",
      "Own end-to-end DevOps for Supranova.ai cross-chain services, including the off-chain components of the SupraNova reverse bridge, now live between Supra and Ethereum.",
      "Also support infrastructure for Playbook, an automated DeFi (AutoFi) project built on Supra.",
      "Deploy and run Kubernetes workloads (CronJobs, internal apps) and the observability stack — Prometheus, Grafana, Loki, InfluxDB, RabbitMQ — with load balancers and custom metrics exporters.",
      "Production on-call for P1/P2 incidents: lead cross-functional response, root cause analysis, remediation, and follow-up actions.",
      "Configured IAM and SSO for centralized access, and built a read-only, scheduled cloud security scanner that tracks every finding until it is fixed.",
      "Built an AI-assisted FinOps dashboard for the whole infrastructure (cost by service, environment, and component) and AI-assisted triage that summarizes incoming bug bounty reports for reviewers.",
    ],
  },
  {
    company: "Supra",
    dateRange: "Mar 2024 – Sep 2025",
    role: "Associate DevOps Engineer (Blockchain)",
    bullets: [
      "Supported end-to-end DevOps workflows for cross-chain services (Supranova.ai), focusing on safe Git-based releases and reliable rollouts.",
      "Deployed and maintained Full Node and RPC infrastructure on Linux (Ubuntu) in production across GCP, DigitalOcean, and Latitude.sh, including provisioning and scaling.",
      "Contributed to high-availability and load balancer configuration for validator and RPC endpoints.",
      "Built and maintained Grafana dashboards; helped implement Prometheus- and log-based alerting aligned to SRE observability practices.",
      "Contributed to Terraform, Ansible, and YAML-driven automation; assisted with CI/CD pipelines (Jenkins, GitHub Actions) and configuration management.",
      "Supported FinOps and cost-tracking initiatives; helped document runbooks and on-call procedures.",
      "Analysed GCP Security Command Center (SCC) findings for infrastructure and workloads; partnered on remediation for a more secure production environment.",
      "Partnered with blockchain and backend teams on release planning, deployments, and incident response.",
    ],
  },
];

/** Trimmed experience for one-page ATS PDF/DOCX — portfolio keeps full WORK_EXPERIENCE. */
export const WORK_EXPERIENCE_RESUME: CvWorkExperience[] = [
  {
    company: "Supra, India",
    dateRange: "Oct 2025 – Present",
    role: "DevOps Engineer (Blockchain)",
    bullets: [
      "Operate 100+ validator nodes and 50+ RPC endpoints across GCP, DigitalOcean, and Latitude.sh bare metal at 95–99% uptime, with HA, load balancing, and failover.",
      "Cut MTTR by 40% and noisy alerts by ~70% with Grafana, Prometheus, Alertmanager, and SLO/SLA dashboards; standardized per-chain RPC alerting (Ethereum, Arbitrum).",
      "Led the migration to single-service Kubernetes deployments (Helm, HashiCorp Vault secrets), improving fault isolation, scaling, and per-service observability.",
      "Automate infrastructure with Terraform and Ansible; run CI/CD (Jenkins, GitHub Actions, Cloud Build) and ArgoCD GitOps deployments (staging, production).",
      "Built QA test-automation pipelines in CI for multiple teams; hardened ephemeral GitHub Actions runners (fresh images, canary rollouts).",
      "Own end-to-end DevOps for Supranova.ai cross-chain services, incl. the SupraNova reverse bridge's off-chain components, and support Playbook (AutoFi on Supra).",
      "Production on-call for P1/P2 incidents: lead cross-functional response, RCA, and follow-ups.",
      "Configured IAM and SSO; run a 3-node production Vault Raft cluster; run daily Trivy image scans, nightly dependency scans, weekly external scans, and Renovate; built a read-only cloud security scanner that tracks findings to remediation.",
      "Built AI-assisted triage that summarizes incoming bug bounty reports for reviewers.",
      "Cut infrastructure costs via self-hosted Elestio, ScaleGrid, and migrations; built billing exporters (DigitalOcean, GCP, Latitude.sh) feeding an AI-assisted FinOps dashboard.",
      "Work with Cloudflare (Workers, R2, domains) and OpenTelemetry; use AI daily (Claude Code, subagents, hooks).",
    ],
  },
  {
    company: "Supra, India",
    dateRange: "Mar 2024 – Sep 2025",
    role: "Associate DevOps Engineer (Blockchain)",
    bullets: [
      "Deployed and maintained Full Node and RPC infrastructure on Ubuntu across GCP, DigitalOcean, and Latitude.sh.",
      "Set up and deployed ecosystem projects, maintained their uptime, and took part in migration activities.",
      "Contributed to Terraform and Ansible automation: wrote Terraform scripts and maintained IaC for all deployments.",
      "Managed Cloudflare domains, Workers and R2; cut costs by setting up self-hosted Elestio services and ScaleGrid databases.",
      "Built Grafana dashboards and Prometheus/log-based alerting; instrumented services with OpenTelemetry.",
      "Debugged production issues with AI assistance and hands-on; supported Supranova.ai releases; wrote runbooks.",
    ],
  },
];

export const EDUCATION = {
  school: "United Institute of Technology",
  dateRange: "Nov 2020 – May 2024",
  degree: "Bachelor of Engineering, Robotics and Automation",
} as const;

export type CvSkillLine = { label: string; value: string };

export const TECHNICAL_SKILLS: CvSkillLine[] = [
  {
    label: "Cloud & Bare Metal Platforms:",
    value:
      "GCP, DigitalOcean, Latitude.sh (bare metal), AWS (familiar)",
  },
  {
    label: "Operating Systems:",
    value: "Linux, Ubuntu",
  },
  {
    label: "Containerization & Orchestration:",
    value:
      "Docker, Kubernetes (CronJobs, Services, LoadBalancers, monitoring stack deployments)",
  },
  {
    label: "Infrastructure as Code & Scripting:",
    value: "Terraform, Ansible, Bash, Python, YAML",
  },
  {
    label: "CI/CD & Version Control:",
    value: "Jenkins, GitHub Actions, Cloud Build, ArgoCD (GitOps, staging and production), Git",
  },
  {
    label: "Monitoring & Observability:",
    value:
      "Grafana, Prometheus, Alertmanager, Loki, InfluxDB, log-based & metric-based alerting",
  },
  {
    label: "Messaging & integration:",
    value: "RabbitMQ",
  },
  {
    label: "Identity, Access & Security:",
    value:
      "IAM, SSO, HashiCorp Vault (Raft), Trivy, Renovate, GCP Security Command Center (SCC), cloud security scanning, security hardening",
  },
  {
    label: "AI-assisted engineering:",
    value: "Claude Code (subagents, hooks), ChatGPT, Gemini, AI-assisted FinOps and triage tooling",
  },
  {
    label: "Blockchain Infrastructure:",
    value:
      "RPC nodes, Validators, Full nodes (mainnet + testnet): Ethereum, Arbitrum, Polygon, Avalanche, Base, Linea, Blast, XDC, NeoX, Hedera, Aptos; Move VM, EVM, Cross-chain infrastructure (Supranova.ai)",
  },
  {
    label: "Collaboration & leadership:",
    value:
      "Incident leadership, cross-functional collaboration, communication under pressure",
  },
];

/** Compact skills block for one-page ATS exports. */
export const TECHNICAL_SKILLS_RESUME: CvSkillLine[] = [
  {
    label: "Cloud & Platforms:",
    value: "GCP, DigitalOcean, Latitude.sh, Cloudflare (Workers, R2, domains), Elestio, ScaleGrid, AWS (familiar)",
  },
  {
    label: "Containers & Orchestration:",
    value: "Docker, Kubernetes, Helm (CronJobs, Services, LoadBalancers, observability stacks), Linux/Ubuntu",
  },
  {
    label: "Infrastructure as Code, CI/CD & Scripting:",
    value: "Terraform, Ansible, Bash, Python, YAML, Jenkins, GitHub Actions, Cloud Build, ArgoCD (GitOps), QA test automation, Git",
  },
  {
    label: "Observability & Messaging:",
    value: "Grafana, Prometheus, Alertmanager, Loki, OpenTelemetry, InfluxDB, RabbitMQ, Valkey",
  },
  {
    label: "AI-assisted engineering:",
    value: "Claude Code (subagents, hooks), ChatGPT, Gemini, AI-assisted FinOps and triage tooling",
  },
  {
    label: "Security & Access:",
    value:
      "IAM, SSO, HashiCorp Vault (Raft), Trivy, Renovate, GCP SCC, multi-cloud security scans, security hardening",
  },
  {
    label: "Blockchain Infrastructure:",
    value:
      "RPC, validator, and full nodes (mainnet + testnet): Ethereum, Arbitrum, Polygon, Avalanche, Base, Linea, Blast, XDC, NeoX, Hedera, Aptos; Move VM, EVM",
  },
  {
    label: "Leadership:",
    value: "On-call, incident leadership, cross-functional collaboration",
  },
];

export const DOWNLOAD_FILENAMES = {
  pdf: "Jayanth-GB-Resume.pdf",
  docx: "Jayanth-GB-Resume.docx",
} as const;
