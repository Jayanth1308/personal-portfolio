export type TileId =
  | "actions"
  | "jenkins"
  | "terraform"
  | "ansible"
  | "kubernetes"
  | "vault"
  | "prometheus"
  | "alertmanager"
  | "grafana";

export type CanvasNode = { id: TileId; x: number; y: number };
export type CanvasEdge = { from: TileId; to: TileId };

export const TILES: { id: TileId; name: string; group: string }[] = [
  { id: "actions", name: "GitHub Actions", group: "CI" },
  { id: "jenkins", name: "Jenkins", group: "CI" },
  { id: "terraform", name: "Terraform", group: "IaC" },
  { id: "ansible", name: "Ansible", group: "IaC" },
  { id: "kubernetes", name: "Kubernetes", group: "Runtime" },
  { id: "vault", name: "Vault", group: "Security" },
  { id: "prometheus", name: "Prometheus", group: "Observability" },
  { id: "alertmanager", name: "Alertmanager", group: "Observability" },
  { id: "grafana", name: "Grafana", group: "Observability" },
];

const ALIASES: Record<string, TileId> = {
  actions: "actions",
  "github-actions": "actions",
  githubactions: "actions",
  jenkins: "jenkins",
  terraform: "terraform",
  tf: "terraform",
  ansible: "ansible",
  kubernetes: "kubernetes",
  k8s: "kubernetes",
  vault: "vault",
  prometheus: "prometheus",
  alertmanager: "alertmanager",
  am: "alertmanager",
  grafana: "grafana",
};

export function tileName(id: TileId) {
  return TILES.find((tile) => tile.id === id)?.name ?? id;
}

export function resolveTile(raw: string): TileId | null {
  const key = raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, "");
  return ALIASES[key] ?? null;
}

export function spotFor(index: number) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return { x: 4 + col * 32, y: 8 + row * 30 };
}

export function addTile(nodes: CanvasNode[], id: TileId): CanvasNode[] {
  if (nodes.some((node) => node.id === id)) return nodes;
  return [...nodes, { id, ...spotFor(nodes.length) }];
}

export function productionPreset(): { nodes: CanvasNode[]; edges: CanvasEdge[] } {
  const order: TileId[] = [
    "terraform",
    "ansible",
    "vault",
    "kubernetes",
    "prometheus",
    "alertmanager",
    "grafana",
  ];
  return {
    nodes: order.map((id, index) => ({ id, ...spotFor(index) })),
    edges: [
      { from: "terraform", to: "kubernetes" },
      { from: "ansible", to: "kubernetes" },
      { from: "vault", to: "kubernetes" },
      { from: "kubernetes", to: "prometheus" },
      { from: "prometheus", to: "alertmanager" },
      { from: "prometheus", to: "grafana" },
    ],
  };
}

function linked(edges: CanvasEdge[], from: TileId, to: TileId) {
  return edges.some((edge) => edge.from === from && edge.to === to);
}

export function canvasReview(nodes: CanvasNode[], edges: CanvasEdge[], firing: boolean) {
  const has = (id: TileId) => nodes.some((node) => node.id === id);
  if (nodes.length === 0) {
    return {
      title: "Empty canvas",
      lines: ["Add a tile. Kubernetes is the fleet. Prometheus is what measures it."],
    };
  }

  const lines: string[] = [];
  if (!has("kubernetes")) lines.push("Nothing is running the fleet yet.");
  if (has("kubernetes") && !linked(edges, "terraform", "kubernetes") && !linked(edges, "ansible", "kubernetes")) {
    lines.push("Kubernetes is here, and nothing is feeding it a build.");
  }
  if (has("kubernetes") && !linked(edges, "kubernetes", "prometheus")) {
    lines.push("The fleet is up and nothing is measuring it.");
  }
  if (has("prometheus") && !linked(edges, "kubernetes", "prometheus")) {
    lines.push("Prometheus is here, but the fleet is not wired into it.");
  }
  if (linked(edges, "kubernetes", "prometheus") && !linked(edges, "prometheus", "alertmanager")) {
    lines.push("Metrics are collected. Nobody gets paged.");
  }
  if (linked(edges, "prometheus", "alertmanager") && !has("grafana")) {
    lines.push("A page can fire, and there is no dashboard to open next.");
  }
  if (linked(edges, "prometheus", "alertmanager") && firing) {
    lines.push("This sample is over the line. On-call would get a page.");
  }
  if (linked(edges, "prometheus", "alertmanager") && !firing) {
    lines.push("The page path is wired, and this sample would stay quiet.");
  }

  const healthy =
    has("kubernetes") &&
    (linked(edges, "terraform", "kubernetes") || linked(edges, "ansible", "kubernetes")) &&
    linked(edges, "kubernetes", "prometheus") &&
    linked(edges, "prometheus", "alertmanager") &&
    has("grafana") &&
    linked(edges, "vault", "kubernetes");

  if (healthy) {
    return {
      title: "Production shape",
      lines: [
        "Terraform or Ansible feeds Kubernetes, Vault holds the secret, Prometheus measures the fleet, Alertmanager can page, and Grafana is the next look.",
        firing
          ? "This sample would page."
          : "This sample would stay quiet.",
      ],
    };
  }

  return { title: lines.length ? "Still a gap" : "Keep wiring", lines };
}

export type CanvasCommand =
  | { kind: "add"; tile: TileId }
  | { kind: "remove"; tile: TileId }
  | { kind: "wire"; from: TileId; to: TileId }
  | { kind: "preset" }
  | { kind: "clear" }
  | { kind: "pass" };

export function parseCanvasCommand(raw: string): CanvasCommand {
  const parts = raw.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const [cmd, ...rest] = parts;
  if (!cmd) return { kind: "pass" };
  if (cmd === "preset" || cmd === "fleet" || cmd === "production") return { kind: "preset" };
  if (cmd === "clear-canvas" || cmd === "empty") return { kind: "clear" };
  if (cmd === "add" || cmd === "remove") {
    const tile = resolveTile(rest.join(" "));
    if (!tile) return { kind: "pass" };
    return { kind: cmd, tile };
  }
  if (cmd === "wire" && rest.length >= 2) {
    const from = resolveTile(rest[0] ?? "");
    const to = resolveTile(rest.slice(1).join(" "));
    if (!from || !to) return { kind: "pass" };
    return { kind: "wire", from, to };
  }
  return { kind: "pass" };
}
