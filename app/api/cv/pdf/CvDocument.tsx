import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  Link,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";

// Disable hyphenation so words like "infrastructure" and "observability" are never
// broken with hidden characters (e.g. ￾) that break ATS parsing and look wrong.
Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    padding: 48,
    fontFamily: "Helvetica",
    fontSize: 10,
  },
  header: {
    marginBottom: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 11,
    marginBottom: 10,
    textAlign: "center",
  },
  linkRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
    marginBottom: 8,
  },
  link: {
    color: "#0ea5e9",
    textDecoration: "none",
    fontSize: 10,
  },
  linkSeparator: {
    marginHorizontal: 6,
    fontSize: 10,
  },
  divider: {
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    textAlign: "left",
  },
  body: {
    marginBottom: 8,
    lineHeight: 1.45,
    textAlign: "left",
  },
  bulletList: {
    marginLeft: 0,
    paddingLeft: 0,
  },
  bullet: {
    marginLeft: 14,
    marginBottom: 4,
    lineHeight: 1.4,
    textAlign: "left",
  },
  jobBlock: {
    marginBottom: 4,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 10,
  },
  company: {
    fontWeight: "bold",
    fontSize: 11,
  },
  date: {
    fontSize: 9,
    color: "#444",
  },
  role: {
    fontSize: 9,
    marginBottom: 8,
    marginTop: 2,
    color: "#333",
  },
  contactBlock: {
    marginTop: 12,
  },
  contactLine: {
    marginBottom: 4,
    flexDirection: "row",
    alignItems: "center",
  },
  contactLabel: {
    width: 72,
    fontSize: 10,
  },
});

const summaryText =
  "Blockchain-focused DevOps Engineer specializing in production-grade RPC and validator infrastructure across multi-cloud environments (GCP, DigitalOcean). " +
  "Experienced in operating 100+ validator nodes and 50+ RPC endpoints with approximately 95–99% uptime, supported by real-time observability and on-call readiness. " +
  "Consistently optimizes cloud spend, achieving up to 70% infrastructure cost reduction through right-sizing, FinOps analysis, and effective use of managed services and open-source tooling.";

const mainRoleBullets = [
  "Designed and operated 100+ validator nodes and 50+ RPC endpoints across multi-cloud environments (GCP, DigitalOcean), maintaining approximately 95–99% uptime with high-availability, load balancing, and failover.",
  "Provisioned and managed cloud infrastructure across GCP and DigitalOcean (Compute Engine, Droplets, Cloud Run, App Platform); leveraged managed services and event-driven functions to optimize scalability and reduce operational overhead.",
  "Implemented Grafana-based monitoring and custom dashboards with log/metric-based alerting, reducing MTTR by 40%, cutting false positives by ~30%, and maintaining SLO/SLA visibility via dashboards and log pipeline.",
  "Automated infrastructure provisioning and configuration management using Terraform and Ansible; streamlined CI/CD (Jenkins, GitHub Actions, Cloud Build) for faster and safer releases.",
  "Deployed and managed Kubernetes workloads including CronJobs, internal web applications, and observability stack components (Prometheus, Grafana, Loki, InfluxDB, RabbitMQ); configured Load Balancer services and custom metrics exporters to support highly available, scalable RPC infrastructure.",
  "Configured IAM and Single Sign-On (SSO) for centralized access control and security hardening.",
  "Participated in production on-call rotation for blockchain infrastructure; handled P1/P2 incidents, contributed to root cause analysis, and drove remediation and follow-up actions.",
  "Owned end-to-end DevOps workflows for cross-chain services (Supranova.ai), aligning deployments with SLOs and reliability objectives while maintaining deployment efficiency.",
  "Built cost-tracking dashboards to monitor infrastructure usage and support 70% cost optimization initiatives.",
];

const associateBullets = [
  "Helped run end-to-end DevOps workflows for cross-chain services (Supranova.ai), focusing on safe releases and reliable rollouts.",
  "Deployed and maintained Full Node and RPC infrastructure in production across multi-cloud environments (GCP, DigitalOcean), including environment provisioning and scaling.",
  "Contributed to high-availability and load balancer configuration for validator and RPC endpoints.",
  "Built and maintained Grafana dashboards for monitoring; helped implement log/metric alerting and observability practices.",
  "Contributed to infrastructure automation using Terraform and Ansible; assisted with CI/CD pipelines (Jenkins, GitHub Actions) and configuration management.",
  "Analysed GCP Security Command Center (SCC) findings for infrastructure code and workloads, identified vulnerabilities, and worked with the team to remediate misconfigurations for a more secure production environment.",
];

export function CvDocument() {
  return (
    <Document
      title="Jayanth G B - Resume"
      author="Jayanth G B"
      subject="Blockchain DevOps Engineer Resume"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.title}>Jayanth G B</Text>
          <Text style={styles.subtitle}>DevOps / Site Reliability Engineer (Blockchain Infrastructure)</Text>
          <View style={styles.linkRow}>
            <Link src="https://www.linkedin.com/in/jayanth-gb" style={styles.link}>
              LinkedIn: linkedin.com/in/jayanth-gb
            </Link>
            <Text style={styles.linkSeparator}>|</Text>
            <Link src="mailto:jayanth2k2@gmail.com" style={styles.link}>
              jayanth2k2@gmail.com
            </Link>
            <Text style={styles.linkSeparator}>|</Text>
            <Link src="https://jayanthgb.vercel.app/" style={styles.link}>
              Portfolio: jayanthgb.vercel.app
            </Link>
          </View>
          <Text style={{ fontSize: 9, marginBottom: 4 }}>
            Coimbatore, Tamil Nadu, India · +91-9952910324
          </Text>
        </View>
        <View style={styles.divider} />

        <Text style={styles.sectionTitle}>Professional Summary</Text>
        <Text style={styles.body}>{summaryText}</Text>
        <Text style={[styles.body, { fontSize: 9 }]}>
          <Text style={{ fontWeight: "bold" }}>Core Competencies: </Text>
          High Availability Architecture · Site Reliability Engineering (SRE) · Infrastructure Automation · Observability · Incident Response · FinOps Optimization · Distributed Systems
        </Text>

        <Text style={styles.sectionTitle}>Work Experience</Text>
        <View style={styles.jobBlock}>
          <View style={styles.jobHeader}>
            <Text style={styles.company}>Supra</Text>
            <Text style={styles.date}>October 2024 – Present</Text>
          </View>
          <Text style={styles.role}>DevOps Engineer (Blockchain)</Text>
          {mainRoleBullets.map((item, i) => (
            <Text key={i} style={styles.bullet}>• {item}</Text>
          ))}
        </View>

        <View style={styles.jobBlock}>
          <View style={styles.jobHeader}>
            <Text style={styles.company}>Supra</Text>
            <Text style={styles.date}>March 2024 – September 2024</Text>
          </View>
          <Text style={styles.role}>Associate DevOps Engineer (Blockchain)</Text>
          {associateBullets.map((item, i) => (
            <Text key={i} style={styles.bullet}>• {item}</Text>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Education</Text>
        <View style={styles.jobHeader}>
          <Text style={styles.company}>United Institute of Technology</Text>
          <Text style={styles.date}>November 2020 – May 2024</Text>
        </View>
        <Text style={styles.body}>Bachelor of Engineering, Robotics and Automation</Text>

        <Text style={styles.sectionTitle}>Technical Skills</Text>
        <Text style={styles.body}><Text style={{ fontWeight: "bold" }}>Cloud & Bare Metal Platforms:</Text> GCP, DigitalOcean, Latitude.sh (bare metal)</Text>
        <Text style={styles.body}><Text style={{ fontWeight: "bold" }}>Containerization & Orchestration:</Text> Docker, Kubernetes (CronJobs, Services, LoadBalancers, monitoring stack deployments)</Text>
        <Text style={styles.body}><Text style={{ fontWeight: "bold" }}>Infrastructure as Code & Scripting:</Text> Terraform, Ansible, Bash, Python</Text>
        <Text style={styles.body}><Text style={{ fontWeight: "bold" }}>CI/CD:</Text> Jenkins, GitHub Actions, Cloud Build</Text>
        <Text style={styles.body}><Text style={{ fontWeight: "bold" }}>Monitoring & Observability:</Text> Grafana, Prometheus, Loki, InfluxDB, log-based & metric-based alerting</Text>
        <Text style={styles.body}><Text style={{ fontWeight: "bold" }}>Blockchain:</Text> RPC nodes, Validators, Cross-chain infra</Text>

        <Text style={styles.sectionTitle}>Contact Information</Text>
        <View style={styles.contactBlock}>
          <View style={styles.contactLine}>
            <Text style={styles.contactLabel}>Email:</Text>
            <Link src="mailto:jayanth2k2@gmail.com" style={styles.link}>jayanth2k2@gmail.com</Link>
          </View>
          <View style={styles.contactLine}>
            <Text style={styles.contactLabel}>LinkedIn:</Text>
            <Link src="https://www.linkedin.com/in/jayanth-gb" style={styles.link}>linkedin.com/in/jayanth-gb</Link>
          </View>
          <View style={styles.contactLine}>
            <Text style={styles.contactLabel}>Portfolio:</Text>
            <Link src="https://jayanthgb.vercel.app/" style={styles.link}>jayanthgb.vercel.app</Link>
          </View>
        </View>
      </Page>
    </Document>
  );
}
