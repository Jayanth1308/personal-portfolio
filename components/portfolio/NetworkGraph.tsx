"use client";

import { motion } from "framer-motion";

const NODES = [
  { id: "gcp", label: "GCP", x: 60, y: 50, delay: 0 },
  { id: "do", label: "DigitalOcean", x: 60, y: 130, delay: 0.4 },
  { id: "k8s", label: "K8s", x: 160, y: 90, delay: 0.8 },
  { id: "tf", label: "Terraform", x: 160, y: 170, delay: 1.2 },
  { id: "ansible", label: "Ansible", x: 260, y: 170, delay: 1.6 },
  { id: "prom", label: "Prometheus", x: 260, y: 50, delay: 2.0 },
  { id: "graf", label: "Grafana", x: 340, y: 90, delay: 2.4 },
  { id: "rpc", label: "RPC Node", x: 340, y: 170, delay: 2.8 },
  { id: "val", label: "Validator", x: 420, y: 130, delay: 3.2 },
];

const CONNECTIONS: [string, string][] = [
  ["gcp", "k8s"],
  ["do", "k8s"],
  ["k8s", "prom"],
  ["k8s", "tf"],
  ["tf", "ansible"],
  ["prom", "graf"],
  ["graf", "rpc"],
  ["graf", "val"],
  ["rpc", "val"],
  ["gcp", "tf"],
  ["do", "ansible"],
];

function getNode(id: string) {
  return NODES.find((n) => n.id === id)!;
}

function TravelingDot({
  from,
  to,
  delay,
}: {
  from: string;
  to: string;
  delay: number;
}) {
  const a = getNode(from);
  const b = getNode(to);

  return (
    <motion.circle
      r="3"
      fill="#00d4ff"
      initial={{ cx: a.x, cy: a.y, opacity: 0 }}
      animate={{
        cx: [a.x, b.x],
        cy: [a.y, b.y],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}

export default function NetworkGraph() {
  return (
    <div className="graph-breathe relative min-h-[300px] w-full">
      <div className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-accent-green/30 bg-card/90 px-2.5 py-1 font-mono text-[10px] text-accent-green backdrop-blur-sm">
        <span className="live-dot h-1.5 w-1.5 rounded-full bg-accent-green" />
        LIVE
      </div>

      <svg viewBox="0 0 480 220" className="h-full w-full" aria-hidden="true">
        <defs>
          <filter id="node-glow">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {CONNECTIONS.map(([from, to], i) => {
          const a = getNode(from);
          const b = getNode(to);
          return (
            <line
              key={`${from}-${to}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="#1e2d3d"
              strokeWidth="1.5"
            />
          );
        })}

        {CONNECTIONS.map(([from, to], i) => (
          <TravelingDot key={`dot-${i}`} from={from} to={to} delay={i * 0.5} />
        ))}

        {NODES.map((node) => (
          <g key={node.id} filter="url(#node-glow)">
            <motion.g
              animate={{ scale: [1, 1.05, 1] }}
              transition={{
                duration: 3,
                delay: node.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: `${node.x}px ${node.y}px` }}
            >
              <circle cx={node.x} cy={node.y} r="18" fill="#111827" stroke="#1e2d3d" strokeWidth="1.5" />
              <circle cx={node.x + 12} cy={node.y - 12} r="3" fill="#00ff88" className="live-dot" />
              <text
                x={node.x}
                y={node.y + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#e2e8f0"
                fontSize="7"
                fontFamily="monospace"
              >
                {node.label}
              </text>
            </motion.g>
          </g>
        ))}
      </svg>
    </div>
  );
}
