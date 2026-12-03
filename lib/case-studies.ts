export type CaseStudy = {
  slug: string;
  status: string;
  title: string;
  summary: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  approach: string[];
  outcomes: string[];
  lessons: string[];
  /** A small public example of the same pattern. Not the production code, which stays private. */
  example?: { name: string; url: string };
};

/** Public case studies. Production proof first, then the rest of the work. */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "rpc-alerting",
    example: { name: "alert-policies", url: "https://github.com/Jayanth1308/alert-policies" },
    status: "In production",
    title: "Multi-chain RPC alerting",
    summary:
      "Grafana, Prometheus, and Alertmanager tuned so on-call pages point at real incidents on Ethereum and Arbitrum.",
    tags: ["Grafana", "Prometheus", "On-call"],
    metrics: [
      { label: "Alert noise", value: "~70% less" },
      { label: "MTTR", value: "40% lower" },
      { label: "Fleet", value: "50+ RPC" },
    ],
    problem:
      "The same health checks were paging for Ethereum and Arbitrum. On-call time went to noise, and real incidents took longer to reach.",
    approach: [
      "Standardized alert policies, with thresholds per chain instead of one global rule.",
      "Added health and latency checks so a page names the endpoint that is actually failing.",
      "Kept Grafana, Prometheus, and Alertmanager as the path from metric to page.",
    ],
    outcomes: [
      "About 70% less noisy on-call alerts across Ethereum and Arbitrum.",
      "40% lower MTTR across 50+ RPC endpoints.",
      "SLO visibility stays on the same dashboards the on-call already uses.",
    ],
    lessons: [
      "A shared threshold across chains is how a page becomes noise.",
      "The useful alert is the one that names the endpoint.",
    ],
  },
  {
    slug: "finops",
    example: { name: "infra-cost", url: "https://github.com/Jayanth1308/infra-cost" },
    status: "Shipped",
    title: "AI-assisted FinOps",
    summary:
      "AI-assisted cost tracking for the whole infrastructure, split by service and environment.",
    tags: ["Infrastructure", "Cost", "FinOps"],
    metrics: [
      { label: "Scope", value: "Whole infra" },
      { label: "Breakdown", value: "Service · env" },
      { label: "Used for", value: "Right-sizing" },
    ],
    problem:
      "Spend for the infrastructure lived in separate billing consoles. Right-sizing started with a spreadsheet, and the service that was growing was hard to see.",
    approach: [
      "Aggregated infrastructure cost by service, environment, and component.",
      "Put AI assistance on that cost data so the view is readable before a person digs into line items.",
      "Used the same view for right-sizing conversations with the teams running the workloads.",
    ],
    outcomes: [
      "One dashboard for the whole infrastructure, instead of a console at a time.",
      "Cost can be traced to a service and an environment.",
      "Right-sizing starts from that view.",
    ],
    lessons: [
      "A cost number that is not tied to a service does not change a deploy.",
    ],
  },
  {
    slug: "security-hardening",
    example: { name: "service-baseline", url: "https://github.com/Jayanth1308/service-baseline" },
    status: "In production",
    title: "Security hardening",
    summary:
      "Centralized access, secrets in Vault, and a path from GCP Security Command Center findings to a fix.",
    tags: ["IAM", "SSO", "Vault"],
    metrics: [
      { label: "Access", value: "IAM + SSO" },
      { label: "Secrets", value: "Vault" },
      { label: "Pods", value: "1 service each" },
    ],
    problem:
      "Production access and secrets were spread across shared workloads and cloud consoles. Security Command Center was raising findings that needed an owner, not another unread list.",
    approach: [
      "Configured IAM and single sign-on so access is granted in one place.",
      "Moved secrets into HashiCorp Vault and split shared multi-container pods into one service per deployment.",
      "Reviewed GCP Security Command Center findings with the people who own the workloads, and partnered on the fixes.",
    ],
    outcomes: [
      "Secrets sit in Vault instead of in the workload spec.",
      "A failure stays inside one service, which also shrinks who can touch it.",
      "SCC findings have a remediation path, not only a dashboard.",
    ],
    lessons: [
      "A finding only counts once someone owns the fix.",
      "Identity and secrets are the control. The audit trail comes after that is true.",
    ],
  },
  {
    slug: "ephemeral-runners",
    example: { name: "runner-canary", url: "https://github.com/Jayanth1308/runner-canary" },
    status: "Shipped",
    title: "Ephemeral CI runners",
    summary:
      "Current images, a fix for shutdowns during self-update, Grafana, and a canary before a wider rollout.",
    tags: ["GitHub Actions", "Prometheus", "Grafana"],
    metrics: [
      { label: "Images", value: "Current" },
      { label: "Rollout", value: "Canary first" },
      { label: "Signals", value: "Grafana" },
    ],
    problem:
      "Ephemeral GitHub Actions runners were shutting down during self-update, and a bad image would have reached the whole fleet at once.",
    approach: [
      "Updated the runner images.",
      "Fixed the unexpected shutdown during self-update.",
      "Added Prometheus and Grafana, and ran a canary before the wider image rollout.",
    ],
    outcomes: [
      "Runners stay up through self-update.",
      "A new image is watched on a canary before it is the default.",
      "Runner health is visible in Grafana.",
    ],
    lessons: [
      "A fleet-wide image change without a canary is how CI becomes the incident.",
    ],
  },
  {
    slug: "reverse-bridge",
    status: "In production",
    title: "SupraNova reverse bridge",
    summary:
      "Off-chain components for the reverse bridge, now live between Supra and Ethereum.",
    tags: ["Cross-chain", "Production", "SupraNova"],
    metrics: [
      { label: "Path", value: "Supra ↔ ETH" },
      { label: "Scope", value: "Off-chain" },
      { label: "State", value: "Live" },
    ],
    problem:
      "The reverse bridge needed its off-chain path operated like the rest of the cross-chain services: deployed against an SLO, not as a one-off.",
    approach: [
      "Owned the off-chain components for SupraNova’s reverse bridge.",
      "Aligned those deploys with the same SLO and reliability goals as the other Supranova.ai services.",
    ],
    outcomes: [
      "The reverse bridge is live between Supra and Ethereum.",
      "Off-chain releases sit in the same delivery path as the rest of the cross-chain work.",
    ],
    lessons: [
      "A bridge is in production when the off-chain path is on the same on-call as the chain services.",
    ],
  },
  {
    slug: "move-evm",
    status: "Shipped",
    title: "Move VM and EVM network",
    summary:
      "A single-node Move VM and EVM network brought up by Ansible and Jenkins, with Grafana from the start.",
    tags: ["Ansible", "Jenkins", "Grafana"],
    metrics: [
      { label: "Topology", value: "Single node" },
      { label: "Bring-up", value: "Ansible + Jenkins" },
      { label: "Signals", value: "Grafana" },
    ],
    problem:
      "A new Move VM and EVM network had to come up the same way every time, with monitoring already on, not added after the first incident.",
    approach: [
      "Wrote the bring-up as an Ansible and Jenkins pipeline.",
      "Included Grafana in that pipeline so the node is observable when it first boots.",
    ],
    outcomes: [
      "Single-node Move VM and EVM network, brought up by the pipeline.",
      "Dashboards exist from the start, not as a follow-up task.",
    ],
    lessons: [
      "Monitoring that is a later ticket is monitoring that is missing on day one.",
    ],
  },
  {
    slug: "bug-bounty-triage",
    status: "In production",
    title: "Bug bounty triage",
    summary:
      "AI-assisted triage on the helpdesk so incoming reports are summarized and ready for review.",
    tags: ["Helpdesk", "Automation", "Python"],
    metrics: [
      { label: "Queue", value: "Helpdesk" },
      { label: "Assist", value: "Summary" },
      { label: "Review", value: "Still human" },
    ],
    problem:
      "Incoming bounty reports arrived faster than a person could read them into a usable summary. Review started late.",
    approach: [
      "Added AI-assisted triage on the helpdesk so each report is summarized before a reviewer opens it.",
      "Left the decision with the reviewer. The summary is the input, not the close.",
    ],
    outcomes: [
      "Reports reach review with a summary already attached.",
      "The reviewer spends time on the finding, not on reconstructing the report.",
    ],
    lessons: [
      "The useful automation is the one that shortens the read, and still leaves the call to a person.",
    ],
  },
  {
    slug: "security-findings",
    example: { name: "security-findings", url: "https://github.com/Jayanth1308/security-findings" },
    status: "Shipped",
    title: "Cloud security findings tracker",
    summary:
      "A read-only dashboard for cloud security findings. Each issue stays open until it is fixed, and the scan never changes the account.",
    tags: ["Read-only", "Daily", "Findings"],
    metrics: [
      { label: "Access", value: "Read-only" },
      { label: "Cadence", value: "Daily" },
      { label: "Findings", value: "Tracked to fix" },
    ],
    problem:
      "Security findings were spread across cloud consoles. Nothing kept a finding open until someone fixed it.",
    approach: [
      "A scheduled scan only reads account configuration.",
      "When a check cannot see its target, the result is left unmarked instead of guessed.",
      "Each finding stays open until it is fixed, and it reopens if the same problem comes back.",
      "Results are grouped so a reviewer can see what is covered and what still needs a person.",
    ],
    outcomes: [
      "One dashboard for findings and scan history.",
      "A summary goes to the team. The scan can be exported for review.",
      "Fix guidance is written for a person. The scanner never changes the cloud.",
      "Access is limited by role, and sign-ins are logged.",
    ],
    lessons: [
      "A check that cannot see the resource should say so.",
      "A finding only counts once someone owns the fix.",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
