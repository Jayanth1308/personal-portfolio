/**
 * Single source of truth for resume content — CV page, PDF, and DOCX stay aligned.
 * Section order (ATS / DevOps guide): Name & Contact → Summary → Key Achievements →
 * Experience → Skills → Education.
 */
export const CV_NAME = "Jayanth G B";

export const CV_JOB_TITLE =
  "DevOps / Site Reliability Engineer (Blockchain Infrastructure)";

export const CV_LOCATION_LINE =
  "Coimbatore, Tamil Nadu, India · +91-9952910324";

export const CV_CONTACT = {
  email: "jayanth2k2@gmail.com",
  linkedin: {
    url: "https://www.linkedin.com/in/jayanth-gb",
    label: "LinkedIn: linkedin.com/in/jayanth-gb",
    path: "linkedin.com/in/jayanth-gb",
  },
  portfolio: {
    url: "https://jayanthgb.vercel.app/",
    label: "Portfolio: jayanthgb.vercel.app",
    host: "jayanthgb.vercel.app",
  },
} as const;

/** ~3–4 lines; keywords woven for ATS (SRE, Linux, Grafana, Prometheus, CI/CD, FinOps, on-call, SLO/SLA). */
export const PROFESSIONAL_SUMMARY =
  "DevOps / SRE engineer specializing in production-grade blockchain infrastructure, RPC endpoints, and validator systems on Linux (Ubuntu) across multi-cloud and bare-metal environments (GCP, DigitalOcean, Latitude.sh; AWS familiar). " +
  "Operates 100+ validator nodes and 50+ RPC endpoints at approximately 95–99% uptime with Grafana and Prometheus observability, production on-call, and led cross-functional incident response with blockchain and backend teams. " +
  "Delivers high-availability platforms via Terraform, Ansible, Kubernetes, and Git-backed CI/CD (Jenkins, GitHub Actions, Cloud Build), with clear SLO/SLA visibility. " +
  "Drives FinOps outcomes, achieving up to 70% infrastructure cost reduction through right-sizing, usage analysis, and managed services.";

export const CORE_COMPETENCIES =
  "High Availability · SRE · On-call & incident management · Incident leadership · Cross-functional collaboration · Infrastructure automation · Observability · FinOps · Distributed systems · Linux (Ubuntu) · Git · YAML";

/** Highlight metrics up front (guide: Key Achievements before Experience). */
export const KEY_ACHIEVEMENTS = [
  "95–99% uptime across 100+ validator nodes and 50+ RPC endpoints in production.",
  "Up to 70% infrastructure cost reduction through FinOps, right-sizing, and managed services.",
  "40% MTTR reduction by standardizing Grafana alerting, dashboards, and log/metric pipelines across 50+ RPC endpoints.",
  "Sole DevOps engineer for Supranova.ai cross-chain services—owned CI/CD, releases, and production reliability end to end.",
] as const;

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
      "Designed and operated 100+ validator nodes and 50+ RPC endpoints across multi-cloud and bare-metal environments (GCP, DigitalOcean, Latitude.sh), maintaining approximately 95–99% uptime with high-availability, load balancing, and failover.",
      "Provisioned and managed Linux (Ubuntu) and cloud infrastructure across GCP and DigitalOcean (Compute Engine, Droplets, Cloud Run, App Platform); leveraged managed services and event-driven functions to optimize scalability and reduce operational overhead.",
      "Implemented Grafana- and Prometheus-based monitoring with custom dashboards and log/metric alerting, reducing MTTR by 40%, cutting false positives by ~30%, and maintaining SLO/SLA visibility.",
      "Standardized alert policies across multi-chain RPC nodes (Ethereum, Arbitrum), reducing noisy alerts by ~70% and improving on-call signal quality.",
      "Automated infrastructure with Terraform, Ansible, and YAML-defined configuration; streamlined Git-centric CI/CD (Jenkins, GitHub Actions, Cloud Build) for faster, safer releases.",
      "Deployed and managed Kubernetes workloads including CronJobs, internal web applications, and observability stack components (Prometheus, Grafana, Loki, InfluxDB, RabbitMQ); configured Load Balancer services and custom metrics exporters for highly available RPC infrastructure.",
      "Configured IAM and Single Sign-On (SSO) for centralized access control and security hardening.",
      "Participated in production on-call and incident management for blockchain infrastructure; handled P1/P2 incidents, led cross-functional incident response, drove root cause analysis, remediation, and follow-up actions.",
      "Owned end-to-end DevOps workflows for cross-chain services (Supranova.ai) as the sole DevOps engineer, aligning deployments with SLOs and reliability goals.",
      "Built a unified FinOps dashboard aggregating GCP and DigitalOcean costs by service, environment, and component—enabling data-driven right-sizing and supporting ~70% infrastructure cost optimization initiatives.",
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
      "Grafana, Prometheus, Loki, InfluxDB, log-based & metric-based alerting",
  },
  {
    label: "Messaging & integration:",
    value: "RabbitMQ",
  },
  {
    label: "Identity, Access & Security:",
    value:
      "IAM, SSO, GCP Security Command Center (SCC), security hardening",
  },
  {
    label: "Blockchain:",
    value: "RPC nodes, Validators, Cross-chain infra",
  },
  {
    label: "Collaboration & leadership:",
    value:
      "Incident leadership, cross-functional collaboration, communication under pressure",
  },
];

export const DOWNLOAD_FILENAMES = {
  pdf: "Jayanth-GB-Resume.pdf",
  docx: "Jayanth-GB-Resume.docx",
} as const;
