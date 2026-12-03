export type SkillFilter =
  | "all"
  | "cloud"
  | "iac"
  | "observability"
  | "cicd"
  | "blockchain";

export type GridSkill = {
  name: string;
  filters: SkillFilter[];
};

export const SKILL_FILTERS: { id: SkillFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cloud", label: "Cloud" },
  { id: "iac", label: "IaC" },
  { id: "observability", label: "Observability" },
  { id: "cicd", label: "CI-CD" },
  { id: "blockchain", label: "Blockchain" },
];

export const GRID_SKILLS: GridSkill[] = [
  { name: "GCP", filters: ["cloud"] },
  { name: "DigitalOcean", filters: ["cloud"] },
  { name: "Latitude.sh", filters: ["cloud"] },
  { name: "AWS", filters: ["cloud"] },
  { name: "Linux / Ubuntu", filters: ["cloud"] },
  { name: "Docker", filters: ["cloud", "cicd"] },
  { name: "Kubernetes", filters: ["cloud", "cicd"] },
  { name: "Terraform", filters: ["iac"] },
  { name: "Ansible", filters: ["iac"] },
  { name: "Bash", filters: ["iac"] },
  { name: "Python", filters: ["iac"] },
  { name: "YAML", filters: ["iac"] },
  { name: "Grafana", filters: ["observability"] },
  { name: "Prometheus", filters: ["observability"] },
  { name: "Alertmanager", filters: ["observability"] },
  { name: "Loki", filters: ["observability"] },
  { name: "InfluxDB", filters: ["observability"] },
  { name: "Alerting", filters: ["observability"] },
  { name: "Jenkins", filters: ["cicd"] },
  { name: "GitHub Actions", filters: ["cicd"] },
  { name: "Ephemeral runners", filters: ["cicd"] },
  { name: "Git", filters: ["cicd"] },
  { name: "HashiCorp Vault", filters: ["iac", "cloud"] },
  { name: "RPC Nodes", filters: ["blockchain"] },
  { name: "Validators", filters: ["blockchain"] },
  { name: "Full nodes · mainnet + testnet", filters: ["blockchain"] },
  { name: "Ethereum", filters: ["blockchain"] },
  { name: "Arbitrum", filters: ["blockchain"] },
  { name: "Polygon", filters: ["blockchain"] },
  { name: "Avalanche", filters: ["blockchain"] },
  { name: "Base", filters: ["blockchain"] },
  { name: "Linea", filters: ["blockchain"] },
  { name: "Blast", filters: ["blockchain"] },
  { name: "XDC", filters: ["blockchain"] },
  { name: "NeoX", filters: ["blockchain"] },
  { name: "Hedera", filters: ["blockchain"] },
  { name: "Aptos", filters: ["blockchain"] },
  { name: "Move VM / EVM", filters: ["blockchain"] },
  { name: "Cross-chain", filters: ["blockchain"] },
  { name: "Cloud security scans", filters: ["cloud"] },
  { name: "IAM / SSO", filters: ["cloud", "iac"] },
  { name: "RabbitMQ", filters: ["cloud"] },
];
