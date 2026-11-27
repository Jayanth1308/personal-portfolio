/**
 * Single source of truth for resume content — CV page, PDF, DOCX, and portfolio stay aligned.
 * Section order (ATS / DevOps guide): Name & Contact → Summary → Key Achievements →
 * Experience → Skills → Education.
 */
export const CV_NAME = "Jayanth G B";

export const CV_JOB_TITLE =
  "DevOps / Site Reliability Engineer (Blockchain Infrastructure)";

/** Broader title for ATS PDF/DOCX — targets general DevOps/SRE roles outside web3. */
export const CV_RESUME_TITLE =
  "DevOps / Site Reliability Engineer — Kubernetes, Multi-cloud & Observability";

export const CV_LOCATION_LINE =
  "Coimbatore, Tamil Nadu, India · +91-9952910324";

export const CV_PHONE = "+91-9952910324";

/** Copy to your LinkedIn headline to match ATS resume messaging. */
export const LINKEDIN_HEADLINE =
  "DevOps / SRE · Kubernetes & Multi-cloud · 100+ nodes · 95–99% uptime · Grafana · Terraform · On-call";

/** Hero badge + contact availability — full-time, contract, freelance. */
export const AVAILABILITY_TAG =
  "Open to full-time · contract · freelance";

export const AVAILABILITY_DETAIL =
  "DevOps / SRE roles — remote or hybrid · IST (UTC+5:30)";

export const CV_CONTACT = {
  email: "jayanth2k2@gmail.com",
  phone: CV_PHONE,
  linkedin: {
    url: "https://www.linkedin.com/in/jayanthgb/",
    label: "LinkedIn: linkedin.com/in/jayanthgb",
    path: "linkedin.com/in/jayanthgb",
  },
  portfolio: {
    url: "https://jayanthgb.vercel.app/",
    label: "Portfolio: jayanthgb.vercel.app",
    host: "jayanthgb.vercel.app",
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

/** Short hero tagline — keep metrics consistent with KEY_ACHIEVEMENTS and OpsOverview. */
export const HERO_TAGLINE =
  "DevOps / SRE · 100+ validator nodes · 50+ RPC endpoints · 95–99% uptime";

/** Opening line on the portfolio. Metrics stay in the stat row, not in this sentence. */
export const HERO_LEAD =
  "I run the infrastructure production depends on.";

export const HERO_SUPPORT =
  "Kubernetes, Terraform, and on-call for validator and RPC fleets across GCP, DigitalOcean, and bare metal, with Grafana in front of the SLO.";

/** Public “now” list. Completed work only — same altitude as the systems cards. */
export const NOW_ITEMS = [
  "Operating 100+ validator nodes and 50+ RPC endpoints, held at 95–99% uptime.",
  "An AI-assisted cost view of the whole infrastructure, split by service and environment.",
  "Ephemeral GitHub Actions runners: current images, a shutdown fix during self-update, and a canary before wider rollout.",
  "A single-node Move VM and EVM network, brought up by Ansible and Jenkins with Grafana from the start.",
  "Notes on Medium, for the point where a definition is clear and the system still isn’t.",
] as const;

export const PRACTICE_LAYERS = [
  {
    title: "Reliability",
    summary:
      "Grafana, Prometheus, and Alertmanager on the path that pages someone.",
    points: [
      "About 70% less noisy alerts on Ethereum and Arbitrum",
      "40% lower MTTR across 50+ RPC endpoints",
      "On-call, RCA, and SLO visibility",
    ],
  },
  {
    title: "Platform",
    summary:
      "Terraform, Ansible, Jenkins, and GitHub Actions, with one service per deployment.",
    points: [
      "Kubernetes workloads and per-service rollbacks",
      "HashiCorp Vault for centralized secrets",
      "Canary before a wider runner rollout",
    ],
  },
  {
    title: "FinOps",
    summary:
      "One AI-assisted view of spend for the whole infrastructure.",
    points: [
      "Infrastructure cost in one dashboard",
      "Cost by service, environment, and component",
      "Right-sizing starts from that view",
    ],
  },
  {
    title: "Chain infrastructure",
    summary:
      "Validators, RPC, and the cross-chain path, monitored from the first deploy.",
    points: [
      "100+ validators and 50+ RPC endpoints",
      "Supranova.ai cross-chain services",
      "Move VM and EVM on an automated pipeline",
    ],
  },
] as const;

/** Portfolio summary blurb (Summary section). */
export const PORTFOLIO_SUMMARY =
  "Blockchain DevOps Engineer focused on resilient, observable, and cost-efficient infrastructure for high-throughput workloads — validator and RPC fleets, cross-chain services, and production automation.";

export const SUMMARY_FOCUS_LEFT = [
  "Blockchain infrastructure: RPC endpoints & validator nodes",
  "Kubernetes-based deployments for scalable node fleets",
  "Terraform, Ansible, YAML, and Git-backed automation for repeatable infra",
  "Linux (Ubuntu) servers and production on-call / incident response",
] as const;

export const SUMMARY_FOCUS_RIGHT = [
  "AI-assisted triage for the bug bounty helpdesk",
  "Monitoring, Grafana dashboards & alerting pipelines aligned to SLOs",
  "AI-assisted FinOps dashboard for cost visibility and right-sizing across the infrastructure",
  "Multi-cloud & bare metal (GCP, DigitalOcean, Latitude.sh; AWS familiar)",
  "Open-source tools and managed services to extend capabilities and optimize costs",
] as const;

export type HeroStat = {
  label: string;
  display?: string;
  value?: number;
  suffix?: string;
  decimals?: number;
};

export const HERO_STATS: HeroStat[] = [
  { label: "Uptime SLO", display: "95–99%" },
  { label: "Validator Nodes", value: 100, suffix: "+", decimals: 0 },
  { label: "RPC Endpoints", value: 50, suffix: "+", decimals: 0 },
  { label: "MTTR Reduction", value: 40, suffix: "%", decimals: 0 },
];

export const HERO_TERMINAL_LINES = [
  {
    prompt: "jayanth@supra:~$ cat role.txt",
    text: `${CV_JOB_TITLE} building scalable RPC platforms, multi-cloud automation (GCP & DigitalOcean), Kubernetes workloads, monitoring systems, and FinOps optimization.`,
    delay: 400,
  },
  {
    prompt: "jayanth@supra:~$ cat focus.txt",
    text: "I design, deploy, and optimize high-availability Full Node and RPC infrastructure across multi-cloud environments, reducing operational overhead and improving reliability.",
    delay: 1200,
  },
  {
    prompt: "jayanth@supra:~$ kubectl get nodes",
    text: "100+ validators · 50+ RPC endpoints · STATUS: Healthy",
    delay: 2200,
  },
] as const;

/** ~3–4 lines; keywords woven for ATS (SRE, Linux, Grafana, Prometheus, CI/CD, FinOps, on-call, SLO/SLA). */
export const PROFESSIONAL_SUMMARY =
  "DevOps / SRE engineer specializing in production-grade blockchain infrastructure, RPC endpoints, and validator systems on Linux (Ubuntu) across multi-cloud and bare-metal environments (GCP, DigitalOcean, Latitude.sh; AWS familiar). " +
  "Operates 100+ validator nodes and 50+ RPC endpoints at 95–99% uptime with Grafana, Prometheus, and Alertmanager observability, production on-call, and cross-functional incident response with blockchain and backend teams. " +
  "Delivers high-availability platforms via Terraform, Ansible, Kubernetes, and Git-backed CI/CD (Jenkins, GitHub Actions, Cloud Build), with clear SLO/SLA visibility across multi-chain RPC workloads (Ethereum, Arbitrum). " +
  "Added AI-assisted triage for the bug bounty helpdesk alongside the existing cross-chain and FinOps work. " +
  "Drives FinOps through an AI-assisted cost dashboard for the whole infrastructure, with right-sizing and usage analysis.";

/** Tighter summary for one-page ATS exports — broader framing, blockchain as domain. */
export const PROFESSIONAL_SUMMARY_RESUME =
  "DevOps / SRE engineer with production ownership of Kubernetes, Terraform, and multi-cloud infrastructure (GCP, DigitalOcean, bare metal; AWS familiar) at scale—100+ nodes, 50+ RPC endpoints, 95–99% uptime. " +
  "Strong observability practice (Grafana, Prometheus, Alertmanager), on-call incident leadership, and CI/CD automation (Jenkins, GitHub Actions). " +
  "Also added AI-assisted triage for the bug bounty helpdesk. " +
  "Background in high-throughput distributed systems and blockchain infrastructure (validators, multi-chain RPC); FinOps-focused, with an AI-assisted cost view of the whole infrastructure.";

export const CORE_COMPETENCIES =
  "High Availability · SRE · On-call & incident management · Incident leadership · Cross-functional collaboration · Infrastructure automation · Observability · FinOps · Distributed systems · Linux (Ubuntu) · Kubernetes · HashiCorp Vault · Multi-chain RPC · Git · YAML";

export const CORE_COMPETENCIES_RESUME =
  "High Availability · SRE · On-call · Kubernetes · Terraform · Ansible · Observability · FinOps · Linux · CI/CD · Incident leadership · Multi-cloud";

/** Highlight metrics up front (guide: Key Achievements before Experience). */
export const KEY_ACHIEVEMENTS = [
  "95–99% uptime across 100+ validator nodes and 50+ RPC endpoints in production.",
  "40% MTTR reduction by standardizing Grafana alerting, dashboards, and log/metric pipelines across 50+ RPC endpoints.",
  "Reduced multi-chain RPC alert noise by ~70% (Ethereum, Arbitrum) through standardized policies, per-chain thresholds, and health/latency checks.",
  "Led Kubernetes workload decomposition and HashiCorp Vault integration—improved fault isolation, scaling, and per-service observability.",
  "Built an AI-assisted FinOps dashboard for the whole infrastructure, for data-driven right-sizing and cost optimization.",
] as const;

/** All 5 achievements on ATS resume — fills the page without padding fluff. */
export const KEY_ACHIEVEMENTS_RESUME = KEY_ACHIEVEMENTS;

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
      "Designed and operated 100+ validator nodes and 50+ RPC endpoints across multi-cloud and bare-metal environments (GCP, DigitalOcean, Latitude.sh), maintaining 95–99% uptime with high-availability, load balancing, and failover.",
      "Provisioned and managed Linux (Ubuntu) and cloud infrastructure across GCP and DigitalOcean (Compute Engine, Droplets, Cloud Run, App Platform); leveraged managed services and event-driven functions to optimize scalability and reduce operational overhead.",
      "Implemented Grafana-, Prometheus-, and Alertmanager-based monitoring with custom dashboards and log/metric alerting, reducing MTTR by 40%, cutting false positives by ~30%, and maintaining SLO/SLA visibility.",
      "Standardized alert policies across multi-chain RPC nodes (Ethereum, Arbitrum), reducing noisy alerts by ~70% and improving on-call signal quality.",
      "Automated infrastructure with Terraform, Ansible, and YAML-defined configuration; streamlined Git-centric CI/CD (Jenkins, GitHub Actions, Cloud Build) for faster, safer releases.",
      "Deployed and managed Kubernetes workloads (CronJobs, internal apps, observability stack: Prometheus, Grafana, Loki, InfluxDB, RabbitMQ); configured Load Balancers and custom metrics exporters for highly available RPC infrastructure.",
      "Led migration from multi-container pods to dedicated single-service Kubernetes deployments; integrated HashiCorp Vault for centralized secrets—improving fault isolation, scalability, observability, and operational efficiency.",
      "Configured IAM and Single Sign-On (SSO) for centralized access control and security hardening.",
      "Participated in production on-call and incident management; handled P1/P2 incidents, led cross-functional incident response, drove root cause analysis, remediation, and follow-up actions.",
      "Owned end-to-end DevOps workflows for cross-chain services (Supranova.ai), aligning deployments with SLOs and reliability goals.",
      "Stood up a single-node Move VM and EVM network through a fully automated Ansible and Jenkins pipeline, with Grafana monitoring included.",
      "Hardened ephemeral GitHub Actions runners: updated images, fixed unexpected shutdowns during self-update, and added Prometheus, Grafana, and a canary rollout.",
      "Added AI-assisted triage to the bug bounty helpdesk so incoming reports are summarized for review.",
      "Built a read-only security dashboard that scans cloud accounts on a schedule and tracks each finding until it is fixed.",
      "Built an AI-assisted FinOps dashboard for the whole infrastructure, aggregating cost by service, environment, and component for data-driven right-sizing.",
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
    company: "Supra",
    dateRange: "Oct 2025 – Present",
    role: "DevOps Engineer (Blockchain)",
    bullets: [
      "Designed and operated 100+ validator nodes and 50+ RPC endpoints across multi-cloud and bare-metal (GCP, DigitalOcean, Latitude.sh), maintaining 95–99% uptime with HA, load balancing, and failover.",
      "Implemented Grafana, Prometheus, and Alertmanager monitoring—40% MTTR reduction, ~30% fewer false positives, and SLO/SLA visibility across 50+ endpoints.",
      "Standardized multi-chain RPC alerting (Ethereum, Arbitrum), reducing noisy alerts by ~70% and improving on-call signal quality.",
      "Automated infrastructure with Terraform, Ansible, and Git-backed CI/CD (Jenkins, GitHub Actions, Cloud Build); managed Kubernetes workloads and observability stack deployments.",
      "Led migration to single-service Kubernetes deployments with HashiCorp Vault—improved fault isolation, scaling, and per-service observability.",
      "Owned end-to-end DevOps for cross-chain services (Supranova.ai), aligning CI/CD releases with SLOs and production reliability goals.",
      "Automated a single-node Move VM and EVM network with Ansible, Jenkins, and Grafana monitoring.",
      "Hardened ephemeral GitHub Actions runners with image updates, lifecycle fixes, Grafana observability, and canary rollouts.",
      "Added AI-assisted triage to the bug bounty helpdesk so incoming reports are summarized for review.",
      "Built a read-only security dashboard that scans cloud accounts on a schedule and tracks each finding until it is fixed.",
      "Production on-call and incident leadership (P1/P2, RCA); built an AI-assisted FinOps dashboard for cost across the whole infrastructure.",
    ],
  },
  {
    company: "Supra",
    dateRange: "Mar 2024 – Sep 2025",
    role: "Associate DevOps Engineer (Blockchain)",
    bullets: [
      "Supported DevOps for cross-chain services (Supranova.ai)—Git-based releases and reliable production rollouts.",
      "Deployed and maintained Full Node and RPC infrastructure on Linux (Ubuntu) across GCP, DigitalOcean, and Latitude.sh.",
      "Built Grafana dashboards and Prometheus/log-based alerting; contributed to Terraform, Ansible, and CI/CD pipelines.",
      "Analysed GCP Security Command Center findings; partnered on remediation and documented runbooks and on-call procedures.",
      "Partnered with blockchain and backend teams on release planning, deployments, and incident response.",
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
    value: "Jenkins, GitHub Actions, Cloud Build, Git",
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
      "IAM, SSO, HashiCorp Vault, GCP Security Command Center (SCC), cloud security scanning, security hardening",
  },
  {
    label: "Blockchain:",
    value:
      "RPC nodes, Validators, Move VM, EVM, Multi-chain (Ethereum, Arbitrum), Cross-chain infra (Supranova.ai), AI-assisted bug bounty triage",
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
    value: "GCP, DigitalOcean, Latitude.sh (bare metal), AWS (familiar), Linux/Ubuntu",
  },
  {
    label: "Containers & Orchestration:",
    value: "Docker, Kubernetes (CronJobs, Services, LoadBalancers, observability stacks)",
  },
  {
    label: "IaC, CI/CD & Scripting:",
    value: "Terraform, Ansible, Bash, Python, YAML, Jenkins, GitHub Actions, Cloud Build, Git",
  },
  {
    label: "Observability & Messaging:",
    value: "Grafana, Prometheus, Alertmanager, Loki, InfluxDB, RabbitMQ",
  },
  {
    label: "Security & Access:",
    value:
      "IAM, SSO, HashiCorp Vault, GCP SCC, multi-cloud security scans, security hardening",
  },
  {
    label: "Domain & Soft Skills:",
    value:
      "RPC nodes, Validators, Move VM, EVM, Multi-chain (Ethereum, Arbitrum), bug bounty triage, incident leadership",
  },
];

export const DOWNLOAD_FILENAMES = {
  pdf: "Jayanth-GB-Resume.pdf",
  docx: "Jayanth-GB-Resume.docx",
} as const;
