import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

const SYSTEMS = [
  {
    status: "In production",
    title: "Bug bounty triage",
    summary:
      "AI-assisted triage on the bug bounty helpdesk, so incoming reports are summarized and ready for the team to review.",
    tags: ["Helpdesk", "Automation", "Python"],
  },
  {
    status: "Live",
    title: "SupraNova reverse bridge",
    summary:
      "Off-chain components for SupraNova’s reverse bridge, now live between Supra and Ethereum.",
    tags: ["Cross-chain", "Production", "SupraNova"],
  },
  {
    status: "Automated",
    title: "Move VM and EVM network",
    summary:
      "Single-node network for Move VM and EVM, brought up by an Ansible and Jenkins pipeline, with Grafana monitoring from the start.",
    tags: ["Ansible", "Jenkins", "Grafana"],
  },
  {
    status: "Shipped",
    title: "Ephemeral CI runners",
    summary:
      "Reliability work on ephemeral GitHub Actions runners: current images, a fix for unexpected shutdowns during self-update, Grafana visibility, and a canary check before a wider image rollout.",
    tags: ["GitHub Actions", "Prometheus", "Grafana"],
  },
] as const;

export default function SystemsSection() {
  return (
    <AnimatedSection id="systems">
      <SectionHeader
        label="Selected work"
        title="Production systems"
        description="Recent production work alongside the validator fleet, observability, and FinOps practice."
      />

      <div className="grid gap-4 md:grid-cols-2">
        {SYSTEMS.map((item) => (
          <article
            key={item.title}
            className="dashboard-panel flex h-full flex-col p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-dash-green">
              {item.status}
            </p>
            <h3 className="mt-2 font-heading text-lg font-semibold text-heading">
              {item.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
              {item.summary}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-card-border bg-surface-deep px-2.5 py-1 font-mono text-[10px] text-heading"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </AnimatedSection>
  );
}
