export type LabMode = "yaml" | "terraform" | "test";

export type LabSpec = {
  name: string;
  namespace: string;
  image: string;
  replicas: string;
  port: string;
  cpu: string;
  memory: string;
  thresholdMs: string;
  sampleMs: string;
  windowMin: string;
};

export const DEFAULT_SPEC: LabSpec = {
  name: "rpc-gateway",
  namespace: "production",
  image: "ghcr.io/example/rpc:1.4.2",
  replicas: "3",
  port: "8545",
  cpu: "500m",
  memory: "1Gi",
  thresholdMs: "400",
  sampleMs: "280",
  windowMin: "5",
};

const FIELD_KEYS: Record<string, keyof LabSpec> = {
  name: "name",
  namespace: "namespace",
  ns: "namespace",
  image: "image",
  replicas: "replicas",
  port: "port",
  cpu: "cpu",
  memory: "memory",
  mem: "memory",
  threshold: "thresholdMs",
  sample: "sampleMs",
  window: "windowMin",
  for: "windowMin",
};

export function dnsName(raw: string) {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
  return cleaned || "app";
}

function terraformIdent(dns: string) {
  const ident = dns.replace(/-/g, "_").replace(/^[^a-z_]/, "n_");
  return ident || "app";
}

function yamlScalar(value: string) {
  if (value === "") return '""';
  if (/[:#{}[\],&*!|>'"%@`]|\s/.test(value)) return JSON.stringify(value);
  return value;
}

function hcl(value: string) {
  return JSON.stringify(value);
}

function wholeNumber(raw: string) {
  if (!/^\d+$/.test(raw.trim())) return null;
  return Number(raw.trim());
}

export function labIssues(spec: LabSpec) {
  const issues: string[] = [];
  const name = spec.name.trim();
  if (!/^[a-z0-9]([-a-z0-9]*[a-z0-9])?$/.test(name)) {
    issues.push("Name should be a lowercase DNS label, like rpc-gateway.");
  }
  if (!/^[a-z0-9]([-a-z0-9]*[a-z0-9])?$/.test(spec.namespace.trim())) {
    issues.push("Namespace should be a lowercase DNS label.");
  }
  if (!/^[a-z0-9][a-z0-9._/:@-]{0,200}$/.test(spec.image.trim())) {
    issues.push("Image should look like registry/name:tag.");
  }
  const replicas = wholeNumber(spec.replicas);
  if (replicas === null || replicas < 1 || replicas > 20) {
    issues.push("Replicas should be a whole number from 1 to 20.");
  }
  const port = wholeNumber(spec.port);
  if (port === null || port < 1 || port > 65535) {
    issues.push("Port should be a whole number from 1 to 65535.");
  }
  if (!/^\d+(\.\d+)?m?$/.test(spec.cpu.trim())) {
    issues.push("CPU should look like 500m or 1.");
  }
  if (!/^\d+(Ki|Mi|Gi)$/.test(spec.memory.trim())) {
    issues.push("Memory should look like 512Mi or 1Gi.");
  }
  const threshold = Number(spec.thresholdMs);
  const sample = Number(spec.sampleMs);
  if (!Number.isFinite(threshold) || threshold <= 0) {
    issues.push("Threshold should be a number of milliseconds.");
  }
  if (!Number.isFinite(sample) || sample < 0) {
    issues.push("Sample should be a number of milliseconds.");
  }
  const windowMin = wholeNumber(spec.windowMin);
  if (windowMin === null || windowMin < 1 || windowMin > 60) {
    issues.push("Window should be 1 to 60 minutes.");
  }
  return issues;
}

export function deploymentYaml(spec: LabSpec) {
  const name = dnsName(spec.name);
  const namespace = dnsName(spec.namespace);
  const image = yamlScalar(spec.image.trim());
  const replicas = spec.replicas.trim() || "1";
  const port = spec.port.trim() || "80";
  const cpu = yamlScalar(spec.cpu.trim() || "100m");
  const memory = yamlScalar(spec.memory.trim() || "128Mi");

  return `apiVersion: apps/v1
kind: Deployment
metadata:
  name: ${name}
  namespace: ${namespace}
  labels:
    app: ${name}
spec:
  replicas: ${replicas}
  selector:
    matchLabels:
      app: ${name}
  template:
    metadata:
      labels:
        app: ${name}
    spec:
      containers:
        - name: ${name}
          image: ${image}
          ports:
            - name: http
              containerPort: ${port}
          resources:
            requests:
              cpu: ${cpu}
              memory: ${memory}
          readinessProbe:
            httpGet:
              path: /healthz
              port: http
            periodSeconds: 10
---
apiVersion: v1
kind: Service
metadata:
  name: ${name}
  namespace: ${namespace}
  labels:
    app: ${name}
spec:
  selector:
    app: ${name}
  ports:
    - name: http
      port: ${port}
      targetPort: http
`;
}

export function terraformHcl(spec: LabSpec) {
  const name = dnsName(spec.name);
  const ident = terraformIdent(name);
  const namespace = dnsName(spec.namespace);
  const image = hcl(spec.image.trim());
  const replicas = spec.replicas.trim() || "1";
  const port = spec.port.trim() || "80";
  const cpu = hcl(spec.cpu.trim() || "100m");
  const memory = hcl(spec.memory.trim() || "128Mi");

  return `resource "kubernetes_deployment_v1" "${ident}" {
  metadata {
    name      = ${hcl(name)}
    namespace = ${hcl(namespace)}
    labels = {
      app = ${hcl(name)}
    }
  }

  spec {
    replicas = ${replicas}

    selector {
      match_labels = {
        app = ${hcl(name)}
      }
    }

    template {
      metadata {
        labels = {
          app = ${hcl(name)}
        }
      }

      spec {
        container {
          name  = ${hcl(name)}
          image = ${image}

          port {
            name           = "http"
            container_port = ${port}
          }

          readiness_probe {
            http_get {
              path = "/healthz"
              port = "http"
            }
            period_seconds = 10
          }

          resources {
            requests = {
              cpu    = ${cpu}
              memory = ${memory}
            }
          }
        }
      }
    }
  }
}

resource "kubernetes_service_v1" "${ident}" {
  metadata {
    name      = ${hcl(name)}
    namespace = ${hcl(namespace)}
    labels = {
      app = ${hcl(name)}
    }
  }

  spec {
    selector = {
      app = ${hcl(name)}
    }

    port {
      name        = "http"
      port        = ${port}
      target_port = "http"
    }
  }
}
`;
}

function alertIdent(name: string) {
  const parts = dnsName(name).split("-").filter(Boolean);
  const pascal = parts.map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join("");
  return `${pascal || "App"}LatencyHigh`;
}

export function alertYaml(spec: LabSpec) {
  const name = dnsName(spec.name);
  const threshold = Number(spec.thresholdMs);
  const seconds = Number.isFinite(threshold) ? String(threshold / 1000) : spec.thresholdMs.trim();
  const windowMin = spec.windowMin.trim() || "5";

  return `groups:
  - name: ${name}
    rules:
      - alert: ${alertIdent(name)}
        expr: histogram_quantile(0.99, sum by (le) (rate(rpc_request_duration_seconds_bucket{job=${yamlScalar(name)}}[5m]))) > ${seconds}
        for: ${windowMin}m
        labels:
          severity: page
        annotations:
          summary: ${yamlScalar(`${name} p99 is above ${spec.thresholdMs.trim() || "0"}ms`)}
`;
}

export function alertVerdict(spec: LabSpec) {
  const threshold = Number(spec.thresholdMs);
  const sample = Number(spec.sampleMs);
  const windowMin = spec.windowMin.trim() || "5";
  if (!Number.isFinite(threshold) || !Number.isFinite(sample)) {
    return {
      firing: false,
      title: "Waiting on numbers",
      detail: "Type a threshold and a sample in milliseconds.",
    };
  }
  if (sample > threshold) {
    return {
      firing: true,
      title: "Would page",
      detail: `${sample}ms is above ${threshold}ms, and it has to stay there for ${windowMin}m.`,
    };
  }
  return {
    firing: false,
    title: "Would stay quiet",
    detail: `${sample}ms is within ${threshold}ms.`,
  };
}

export function outputFor(mode: LabMode, spec: LabSpec) {
  if (mode === "terraform") return terraformHcl(spec);
  if (mode === "test") return alertYaml(spec);
  return deploymentYaml(spec);
}

export function runLabCommand(raw: string, spec: LabSpec, mode: LabMode) {
  const text = raw.trim();
  const lower = text.toLowerCase();
  if (!text) return { spec, mode, lines: [] as string[] };
  if (lower === "clear") return { spec, mode, lines: [] as string[], clear: true };
  if (lower === "reset") {
    return { spec: { ...DEFAULT_SPEC }, mode, lines: ["Reset to the example workload."] };
  }
  if (lower === "help") {
    return {
      spec,
      mode,
      lines: [
        "yaml   terraform   test",
        "name rpc-gateway",
        "image ghcr.io/example/rpc:1.4.2",
        "replicas 3   port 8545   cpu 500m   memory 1Gi",
        "threshold 400   sample 520   window 5",
        "reset   clear",
      ],
    };
  }
  if (lower === "yaml" || lower === "k8s") {
    return { spec, mode: "yaml" as LabMode, lines: ["Showing the Kubernetes manifest."] };
  }
  if (lower === "terraform" || lower === "tf") {
    return { spec, mode: "terraform" as LabMode, lines: ["Showing the Terraform."] };
  }
  if (lower === "test" || lower === "alert") {
    const verdict = alertVerdict(spec);
    return { spec, mode: "test" as LabMode, lines: [verdict.title, verdict.detail] };
  }

  const body = lower.startsWith("set ") ? text.slice(4).trim() : text;
  const space = body.indexOf(" ");
  if (space === -1) {
    return {
      spec,
      mode,
      lines: [`Unknown command: ${text}`, "Type help."],
    };
  }
  const key = body.slice(0, space).toLowerCase();
  const value = body.slice(space + 1).trim();
  const field = FIELD_KEYS[key];
  if (!field) {
    return {
      spec,
      mode,
      lines: [`Unknown field: ${key}`, "Type help."],
    };
  }
  const next = { ...spec, [field]: value };
  const nextMode: LabMode =
    field === "thresholdMs" || field === "sampleMs" || field === "windowMin" ? "test" : mode;
  return { spec: next, mode: nextMode, lines: [`${key} = ${value}`] };
}
