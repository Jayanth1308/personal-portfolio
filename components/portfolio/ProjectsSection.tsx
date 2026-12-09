import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

type Project = {
  name: string;
  url: string;
  title: string;
  summary: string;
  proof: string;
  tags: string[];
};

/** Personal open-source projects. Kept apart from "Selected work", which is production work at Supra. */
const PROJECTS: Project[] = [
  {
    name: "rpc-gateway",
    url: "https://github.com/Jayanth1308/rpc-gateway",
    title: "Health-aware RPC gateway",
    summary:
      "A Go gateway in front of several blockchain RPC providers. It drops a provider that falls behind the chain head or starts failing, retries reads on the next one, and never retries a transaction send.",
    proof: "Race-enabled tests with fake nodes, Helm chart, container image",
    tags: ["Go", "JSON-RPC", "Prometheus", "Helm"],
  },
  {
    name: "llm-serving-sre",
    url: "https://github.com/Jayanth1308/llm-serving-sre",
    title: "SLOs for self-hosted LLMs",
    summary:
      "A load tester finds how many concurrent requests one vLLM replica serves within a time-to-first-token target. Burn-rate alerts, a runbook, and KEDA autoscaling on that measured capacity.",
    proof: "promtool rule tests; CI deploys to kind and gates on capacity",
    tags: ["vLLM", "SLOs", "Kubernetes", "KEDA"],
  },
  {
    name: "incident-copilot",
    url: "https://github.com/Jayanth1308/incident-copilot",
    title: "Read-only incident assistant (MCP)",
    summary:
      "An MCP server that lets an AI assistant triage incidents: firing alerts, PromQL, pod state, logs, recent rollouts and runbooks. Namespace allowlist, secret redaction and an audit log.",
    proof: "Tested against real Prometheus, Alertmanager and a kind cluster",
    tags: ["MCP", "Python", "Kubernetes", "On-call"],
  },
  {
    name: "eks-gitops-platform",
    url: "https://github.com/Jayanth1308/eks-gitops-platform",
    title: "EKS platform with GitOps",
    summary:
      "Terraform builds the VPC, EKS on spot nodes and Pod Identity, then hands off to Argo CD. Add-ons switch on per cluster through labels, admission rules are CEL, and teardown waits for load balancers so nothing keeps billing.",
    proof: "Trivy scan; every commit synced and policy-tested on kind",
    tags: ["AWS", "Terraform", "Argo CD", "GitOps"],
  },
];

const cardClass =
  "dashboard-panel card-panel-hover flex h-full flex-col p-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan";

export default function ProjectsSection() {
  return (
    <AnimatedSection id="projects">
      <SectionHeader
        label="Open source"
        title="Recent projects."
        description="Personal projects, built in the open with tests and CI. They are not production systems; each README says what is tested and what is not."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <a
            key={p.name}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cardClass}
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-dash-cyan">{p.name}</p>
            <h3 className="mt-3 font-heading text-lg font-semibold text-heading">{p.title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.summary}</p>
            <p className="mt-4 text-xs text-dash-green-soft">{p.proof}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-card-border bg-surface-deep px-2.5 py-1 font-mono text-[10px] text-heading"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-xs text-dash-cyan">View on GitHub →</p>
          </a>
        ))}
      </div>
    </AnimatedSection>
  );
}
