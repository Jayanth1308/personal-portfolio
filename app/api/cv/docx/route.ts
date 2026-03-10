import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  ExternalHyperlink,
  AlignmentType,
  TabStopType,
  TabStopPosition,
} from "docx";
import { NextResponse } from "next/server";

const PAGE_MARGIN_TWIPS = 1440; // 1 inch = 1440 twips

export async function GET() {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: PAGE_MARGIN_TWIPS,
              right: PAGE_MARGIN_TWIPS,
              bottom: PAGE_MARGIN_TWIPS,
              left: PAGE_MARGIN_TWIPS,
            },
          },
        },
        children: [
          new Paragraph({
            text: "Jayanth G B",
            heading: HeadingLevel.TITLE,
            alignment: AlignmentType.CENTER,
            spacing: { after: 140 },
          }),
          new Paragraph({
            text: "DevOps / Site Reliability Engineer (Blockchain Infrastructure)",
            alignment: AlignmentType.CENTER,
            spacing: { after: 80 },
          }),
          new Paragraph({
            text: "Coimbatore, Tamil Nadu, India · +91-9952910324",
            alignment: AlignmentType.CENTER,
            spacing: { after: 240 },
          }),
          new Paragraph({
            children: [
              new ExternalHyperlink({
                children: [
                  new TextRun({ text: "LinkedIn: linkedin.com/in/jayanth-gb", style: "Hyperlink" }),
                ],
                link: "https://www.linkedin.com/in/jayanth-gb",
              }),
              new TextRun({ text: "  |  " }),
              new ExternalHyperlink({
                children: [new TextRun({ text: "jayanth2k2@gmail.com", style: "Hyperlink" })],
                link: "mailto:jayanth2k2@gmail.com",
              }),
              new TextRun({ text: "  |  " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({ text: "Portfolio: jayanthgb.vercel.app", style: "Hyperlink" }),
                ],
                link: "https://jayanthgb.vercel.app/",
              }),
            ],
            alignment: AlignmentType.CENTER,
            spacing: { after: 360 },
          }),
          new Paragraph({
            text: "Professional Summary",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.LEFT,
            spacing: { before: 280, after: 140 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text:
                  "DevOps / Site Reliability Engineer specializing in production-grade blockchain infrastructure, RPC endpoints, and validator systems across multi-cloud environments (GCP, DigitalOcean). " +
                  "Experienced in operating 100+ validator nodes and 50+ RPC endpoints with 95%+ uptime for production systems, backed by real-time observability, incident response, and on-call readiness. " +
                  "Focused on infrastructure automation, CI/CD pipelines, and Kubernetes-based deployments to keep services scalable, fault-tolerant, and easy to operate. " +
                  "Consistently optimizes cloud spend, achieving up to 70% infrastructure cost reduction through right-sizing, FinOps analysis, and effective use of managed services and open-source tooling.",
              }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 160 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Core Competencies: ", bold: true }),
              new TextRun({
                text:
                  "High Availability Architecture · Site Reliability Engineering (SRE) · Infrastructure Automation · Observability · Incident Response · FinOps Optimization · Distributed Systems",
              }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 240 },
          }),
          new Paragraph({
            text: "Work Experience",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.LEFT,
            spacing: { before: 280, after: 140 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Supra", bold: true }),
              new TextRun({ text: "\tOctober 2024 – Present" }),
            ],
            tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            text: "DevOps Engineer (Blockchain)",
            alignment: AlignmentType.LEFT,
            spacing: { after: 120 },
          }),
          new Paragraph({
            text: "Designed and operated 100+ validator nodes and 50+ RPC endpoints across multi-cloud environments (GCP, DigitalOcean), maintaining approximately 95–99% uptime with high-availability, load balancing, and failover.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Provisioned and managed cloud infrastructure across GCP and DigitalOcean (Compute Engine, Droplets, Cloud Run, App Platform); leveraged managed services and event-driven functions to optimize scalability and reduce operational overhead.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Implemented Grafana-based monitoring and custom dashboards with log/metric-based alerting, reducing MTTR by 40%, cutting false positives by ~30%, and maintaining SLO/SLA visibility via dashboards and log pipeline.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Automated infrastructure provisioning and configuration management using Terraform and Ansible; streamlined CI/CD (Jenkins, GitHub Actions, Cloud Build) for faster and safer releases.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Deployed and managed Kubernetes workloads including CronJobs, internal web applications, and observability stack components (Prometheus, Grafana, Loki, InfluxDB, RabbitMQ); configured Load Balancer services and custom metrics exporters to support highly available, scalable RPC infrastructure.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Configured IAM and Single Sign-On (SSO) for centralized access control and security hardening.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Participated in production on-call rotation for blockchain infrastructure; handled P1/P2 incidents, contributed to root cause analysis, and drove remediation and follow-up actions.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Owned end-to-end DevOps workflows for cross-chain services (Supranova.ai), aligning deployments with SLOs and reliability objectives while maintaining deployment efficiency.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Built cost-tracking dashboards to monitor infrastructure usage and support 70% cost optimization initiatives.",
            bullet: { level: 0 },
            spacing: { after: 240 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Supra", bold: true }),
              new TextRun({ text: "\tMarch 2024 – September 2024" }),
            ],
            tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            text: "Associate DevOps Engineer (Blockchain)",
            alignment: AlignmentType.LEFT,
            spacing: { after: 120 },
          }),
          new Paragraph({
            text: "Helped run end-to-end DevOps workflows for cross-chain services (Supranova.ai), focusing on safe releases and reliable rollouts.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Deployed and maintained Full Node and RPC infrastructure in production across multi-cloud environments (GCP, DigitalOcean), including environment provisioning and scaling.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Contributed to high-availability and load balancer configuration for validator and RPC endpoints.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Built and maintained Grafana dashboards for monitoring; helped implement log/metric alerting and observability practices.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Contributed to infrastructure automation using Terraform and Ansible; assisted with CI/CD pipelines (Jenkins, GitHub Actions) and configuration management.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Supported FinOps and cost-tracking initiatives; helped document runbooks and on-call procedures.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Analysed GCP Security Command Center (SCC) findings for infrastructure code and workloads, identified vulnerabilities, and worked with the team to remediate misconfigurations for a more secure production environment.",
            bullet: { level: 0 },
            spacing: { after: 60 },
          }),
          new Paragraph({
            text: "Partnered with blockchain and backend teams on release planning, deployments, and incident response.",
            bullet: { level: 0 },
            spacing: { after: 200 },
          }),
          new Paragraph({
            text: "Education",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.LEFT,
            spacing: { before: 280, after: 140 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "United Institute of Technology", bold: true }),
              new TextRun({ text: "\tNovember 2020 – May 2024" }),
            ],
            tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            text: "Bachelor of Engineering, Robotics and Automation",
            alignment: AlignmentType.LEFT,
            spacing: { after: 240 },
          }),
          new Paragraph({
            text: "Technical Skills",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.LEFT,
            spacing: { before: 280, after: 140 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Cloud & Bare Metal Platforms:", bold: true }),
              new TextRun({ text: " GCP, DigitalOcean, Latitude.sh (bare metal)" }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Containerization & Orchestration:", bold: true }),
              new TextRun({
                text: " Docker, Kubernetes (CronJobs, Services, LoadBalancers, monitoring stack deployments)",
              }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Infrastructure as Code:", bold: true }),
              new TextRun({ text: " Terraform, Ansible, Bash, Python" }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "CI/CD:", bold: true }),
              new TextRun({ text: " Jenkins, GitHub Actions, Cloud Build" }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Monitoring & Observability:", bold: true }),
              new TextRun({ text: " Grafana, Prometheus, Loki, InfluxDB, log-based & metric-based alerting" }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Blockchain:", bold: true }),
              new TextRun({ text: " RPC nodes, Validators, Cross-chain infra" }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 240 },
          }),
          new Paragraph({
            text: "Contact Information",
            heading: HeadingLevel.HEADING_1,
            alignment: AlignmentType.LEFT,
            spacing: { before: 280, after: 140 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Email: " }),
              new ExternalHyperlink({
                children: [new TextRun({ text: "jayanth2k2@gmail.com", style: "Hyperlink" })],
                link: "mailto:jayanth2k2@gmail.com",
              }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "LinkedIn: " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({ text: "linkedin.com/in/jayanth-gb", style: "Hyperlink" }),
                ],
                link: "https://www.linkedin.com/in/jayanth-gb",
              }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
          new Paragraph({
            children: [
              new TextRun({ text: "Portfolio: " }),
              new ExternalHyperlink({
                children: [
                  new TextRun({ text: "jayanthgb.vercel.app", style: "Hyperlink" }),
                ],
                link: "https://jayanthgb.vercel.app/",
              }),
            ],
            alignment: AlignmentType.LEFT,
            spacing: { after: 80 },
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBuffer(doc);
  const filename = "Jayanth-GB-Resume.docx";

  return new NextResponse(buffer as any, {
    status: 200,
    headers: {
      "Content-Type":
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
