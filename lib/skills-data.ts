export type SkillLevel = "expert" | "proficient" | "familiar";

export type Skill = {
  name: string;
  level: SkillLevel;
  tooltip: string;
};

export type SkillCategory = {
  title: string;
  skills: Skill[];
};

export const CATEGORY_ICONS: Record<string, string> = {
  "Cloud & Bare Metal Platforms": "☁️",
  "Operating Systems": "🐧",
  "Containerization & Orchestration": "🐳",
  "Infrastructure as Code & Scripting": "📜",
  "CI/CD & Version Control": "🔄",
  "Monitoring & Observability": "📊",
  "Messaging & integration": "📨",
  "Identity, Access & Security": "🔒",
  Blockchain: "⛓️",
  "Collaboration & leadership": "🤝",
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Cloud & Bare Metal Platforms",
    skills: [
      { name: "GCP", level: "expert", tooltip: "Primary cloud for validator nodes, Compute Engine, and Cloud Run workloads." },
      { name: "DigitalOcean", level: "expert", tooltip: "Droplets and App Platform for RPC endpoint fleets and backend services." },
      { name: "Latitude.sh (bare metal)", level: "proficient", tooltip: "Bare-metal provisioning for high-performance validator infrastructure." },
      { name: "AWS (familiar)", level: "familiar", tooltip: "Familiar with core AWS services for multi-cloud portability." },
    ],
  },
  {
    title: "Operating Systems",
    skills: [
      { name: "Linux", level: "expert", tooltip: "Production server administration, tuning, and hardening." },
      { name: "Ubuntu", level: "expert", tooltip: "Primary OS for all validator and RPC node deployments." },
    ],
  },
  {
    title: "Containerization & Orchestration",
    skills: [
      { name: "Docker", level: "expert", tooltip: "Containerized observability stack and supporting services." },
      { name: "Kubernetes (CronJobs, Services, LoadBalancers, monitoring stack)", level: "expert", tooltip: "CronJobs, internal apps, LoadBalancers, and full observability stack on K8s." },
    ],
  },
  {
    title: "Infrastructure as Code & Scripting",
    skills: [
      { name: "Terraform", level: "expert", tooltip: "Declarative multi-cloud infrastructure provisioning." },
      { name: "Ansible", level: "expert", tooltip: "Configuration management and repeatable server setup." },
      { name: "Bash", level: "proficient", tooltip: "Automation scripts for deployment and operational tasks." },
      { name: "Python", level: "proficient", tooltip: "Scripting for infrastructure automation and internal tooling." },
      { name: "YAML", level: "expert", tooltip: "Kubernetes manifests, CI/CD configs, and IaC definitions." },
    ],
  },
  {
    title: "CI/CD & Version Control",
    skills: [
      { name: "Jenkins", level: "expert", tooltip: "Git-centric release pipelines for blockchain services." },
      { name: "GitHub Actions", level: "expert", tooltip: "Automated CI/CD workflows for infrastructure and apps." },
      { name: "Cloud Build", level: "proficient", tooltip: "GCP-native build pipelines for containerized deployments." },
      { name: "Git", level: "expert", tooltip: "Version-controlled infrastructure and release workflows." },
    ],
  },
  {
    title: "Monitoring & Observability",
    skills: [
      { name: "Grafana", level: "expert", tooltip: "Custom dashboards, AI-assisted FinOps views, and SLO visibility." },
      { name: "Prometheus", level: "expert", tooltip: "Metrics collection and alerting for RPC infrastructure." },
      { name: "Loki", level: "proficient", tooltip: "Log aggregation wired into Grafana alerting pipelines." },
      { name: "InfluxDB", level: "proficient", tooltip: "Time-series metrics for observability stack." },
      { name: "Log & metric-based alerting", level: "expert", tooltip: "Standardized alert policies across multi-chain RPC nodes." },
    ],
  },
  {
    title: "Messaging & integration",
    skills: [
      { name: "RabbitMQ", level: "proficient", tooltip: "Message broker deployed on Kubernetes for service integration." },
    ],
  },
  {
    title: "Identity, Access & Security",
    skills: [
      { name: "IAM", level: "expert", tooltip: "Centralized access control across cloud environments." },
      { name: "SSO", level: "proficient", tooltip: "Single Sign-On for secure team access." },
      { name: "GCP Security Command Center (SCC)", level: "proficient", tooltip: "Analysed SCC findings and partnered on remediation." },
      { name: "Multi-cloud security scans", level: "proficient", tooltip: "Read-only cloud security scans, with each finding tracked until it is fixed." },
      { name: "Security hardening", level: "expert", tooltip: "Production environment hardening and access policies." },
    ],
  },
  {
    title: "Blockchain",
    skills: [
      { name: "RPC nodes", level: "expert", tooltip: "50+ RPC endpoints across Ethereum, Arbitrum, and more." },
      { name: "Validators", level: "expert", tooltip: "100+ validator nodes with HA, load balancing, and failover." },
      { name: "Cross-chain infra", level: "expert", tooltip: "End-to-end DevOps for Supranova.ai cross-chain services." },
      { name: "Move VM and EVM", level: "proficient", tooltip: "Single-node network brought up with Ansible, Jenkins, and Grafana." },
      { name: "Bug bounty triage", level: "proficient", tooltip: "AI-assisted triage for the bug bounty helpdesk." },
    ],
  },
  {
    title: "Collaboration & leadership",
    skills: [
      { name: "Incident leadership", level: "expert", tooltip: "Led cross-functional incident response on P1/P2 events." },
      { name: "Cross-functional collaboration", level: "expert", tooltip: "Partnered with blockchain and backend teams on releases." },
      { name: "Communication under pressure", level: "expert", tooltip: "Production on-call and incident management under pressure." },
    ],
  },
];

export const LEVEL_COLORS: Record<SkillLevel, string> = {
  expert: "bg-accent",
  proficient: "bg-accent-cyan",
  familiar: "bg-muted",
};
