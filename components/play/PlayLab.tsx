"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  TILES,
  addTile,
  canvasReview,
  parseCanvasCommand,
  productionPreset,
  tileName,
  type CanvasEdge,
  type CanvasNode,
  type TileId,
} from "@/lib/fleet-canvas";
import {
  DEFAULT_SPEC,
  alertVerdict,
  labIssues,
  outputFor,
  runLabCommand,
  type LabMode,
  type LabSpec,
} from "@/lib/play-lab";

const GROUPS = ["CI", "IaC", "Runtime", "Security", "Observability"] as const;

function modeFromHash(hash: string): LabMode | null {
  const value = hash.replace("#", "");
  if (value === "yaml" || value === "terraform" || value === "test") return value;
  return null;
}

export default function PlayLab() {
  const [spec, setSpec] = useState<LabSpec>(DEFAULT_SPEC);
  const [mode, setMode] = useState<LabMode>("yaml");
  const [nodes, setNodes] = useState<CanvasNode[]>([]);
  const [edges, setEdges] = useState<CanvasEdge[]>([]);
  const [armed, setArmed] = useState<TileId | null>(null);
  const [draft, setDraft] = useState("");
  const [entries, setEntries] = useState<{ input: string; output: string[] }[]>([
    { input: "help", output: ["add kubernetes", "wire kubernetes prometheus", "preset", "replicas 3", "sample 900"] },
  ]);
  const [copied, setCopied] = useState(false);
  const [recall, setRecall] = useState<string[]>([]);
  const [recallIndex, setRecallIndex] = useState(-1);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Follow the URL hash on load and on in-page links such as /play#terraform.
  useEffect(() => {
    function syncFromHash() {
      const fromHash = modeFromHash(window.location.hash);
      if (fromHash) setMode(fromHash);
    }
    const frame = window.requestAnimationFrame(syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const node = scrollerRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [entries]);

  function selectMode(next: LabMode) {
    setMode(next);
    window.history.replaceState(null, "", `#${next}`);
  }

  function place(id: TileId) {
    setNodes((current) => addTile(current, id));
  }

  function wireTo(target: TileId) {
    if (!armed || armed === target) {
      setArmed(null);
      return;
    }
    setEdges((current) => {
      if (current.some((edge) => edge.from === armed && edge.to === target)) return current;
      return [...current, { from: armed, to: target }];
    });
    setArmed(null);
  }

  function loadPreset() {
    const preset = productionPreset();
    setNodes(preset.nodes);
    setEdges(preset.edges);
    setArmed(null);
  }

  function clearCanvas() {
    setNodes([]);
    setEdges([]);
    setArmed(null);
  }

  function onDrag(id: TileId, event: PointerEvent<HTMLDivElement>) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const origin = nodes.find((node) => node.id === id);
    if (!origin) return;
    const startX = event.clientX;
    const startY = event.clientY;
    const start = { x: origin.x, y: origin.y };
    function move(ev: globalThis.PointerEvent) {
      const x = Math.min(78, Math.max(0, start.x + ((ev.clientX - startX) / rect.width) * 100));
      const y = Math.min(78, Math.max(0, start.y + ((ev.clientY - startY) / rect.height) * 100));
      setNodes((current) => current.map((node) => (node.id === id ? { ...node, x, y } : node)));
    }
    function up() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
  }

  function applyCommand(raw: string) {
    const canvas = parseCanvasCommand(raw);
    if (canvas.kind === "add") {
      place(canvas.tile);
      return [`Added ${tileName(canvas.tile)}.`];
    }
    if (canvas.kind === "remove") {
      setNodes((current) => current.filter((node) => node.id !== canvas.tile));
      setEdges((current) => current.filter((edge) => edge.from !== canvas.tile && edge.to !== canvas.tile));
      return [`Removed ${tileName(canvas.tile)}.`];
    }
    if (canvas.kind === "wire") {
      setNodes((current) => addTile(addTile(current, canvas.from), canvas.to));
      setEdges((current) => {
        if (current.some((edge) => edge.from === canvas.from && edge.to === canvas.to)) return current;
        return [...current, { from: canvas.from, to: canvas.to }];
      });
      return [`${tileName(canvas.from)} → ${tileName(canvas.to)}`];
    }
    if (canvas.kind === "preset") {
      loadPreset();
      return ["Loaded the production fleet."];
    }
    if (canvas.kind === "clear") {
      clearCanvas();
      return ["Canvas cleared."];
    }
    const result = runLabCommand(raw, spec, mode);
    setSpec(result.spec);
    if (result.mode !== mode) selectMode(result.mode);
    if ("clear" in result && result.clear) {
      setEntries([]);
      return null;
    }
    return result.lines;
  }

  function onTerminalKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (recall.length === 0) return;
      const next = recallIndex < 0 ? recall.length - 1 : Math.max(0, recallIndex - 1);
      setRecallIndex(next);
      setDraft(recall[next] ?? "");
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (recallIndex < 0) return;
      const next = recallIndex + 1;
      if (next >= recall.length) {
        setRecallIndex(-1);
        setDraft("");
        return;
      }
      setRecallIndex(next);
      setDraft(recall[next] ?? "");
      return;
    }
    if (event.key !== "Enter") return;
    event.preventDefault();
    const command = draft;
    setDraft("");
    setRecallIndex(-1);
    if (!command.trim()) return;
    setRecall((current) => [...current, command]);
    const lines = applyCommand(command);
    if (!lines) return;
    setEntries((current) => [...current, { input: command, output: lines }]);
  }

  const verdict = alertVerdict(spec);
  const review = canvasReview(nodes, edges, verdict.firing);
  const issues = labIssues(spec);
  const output =
    mode === "yaml" && !nodes.some((node) => node.id === "kubernetes")
      ? "# Add Kubernetes to write the manifest.\n"
      : mode === "terraform" && !nodes.some((node) => node.id === "terraform")
        ? "# Add Terraform to write the HCL.\n"
        : mode === "test" &&
            !edges.some((edge) => edge.from === "prometheus" && edge.to === "alertmanager")
          ? "# Wire Prometheus into Alertmanager to test a page.\n"
          : outputFor(mode, spec);

  async function copyOutput() {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-4 xl:grid-cols-[220px_minmax(0,1fr)_300px]">
        <aside className="dashboard-panel min-w-0 p-3">
          {GROUPS.map((group) => (
            <div key={group} className="mb-3 last:mb-0">
              <p className="px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">{group}</p>
              <ul className="mt-1.5 space-y-1.5">
                {TILES.filter((tile) => tile.group === group).map((tile) => {
                  const on = nodes.some((node) => node.id === tile.id);
                  return (
                    <li key={tile.id}>
                      <button
                        type="button"
                        onClick={() => place(tile.id)}
                        className={`w-full cursor-pointer rounded-md border px-3 py-2 text-left font-mono text-xs transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                          on
                            ? "border-dash-green/50 bg-dash-green/10 text-dash-green"
                            : "border-card-border text-heading hover:border-dash-cyan"
                        }`}
                      >
                        {tile.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </aside>

        <section className="dashboard-panel flex min-w-0 flex-col p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
              {nodes.length} {nodes.length === 1 ? "tile" : "tiles"} · {edges.length}{" "}
              {edges.length === 1 ? "wire" : "wires"}
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={loadPreset} className="btn-secondary !px-3 !py-1.5 text-xs">
                Production fleet
              </button>
              <button type="button" onClick={clearCanvas} className="btn-secondary !px-3 !py-1.5 text-xs">
                Reset
              </button>
            </div>
          </div>
          <div
            ref={canvasRef}
            className="relative min-h-[22rem] flex-1 overflow-hidden rounded-md border border-dashed border-card-border bg-surface-deep"
          >
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              {edges.map((edge) => {
                const from = nodes.find((node) => node.id === edge.from);
                const to = nodes.find((node) => node.id === edge.to);
                if (!from || !to) return null;
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={from.x + 12}
                    y1={from.y + 8}
                    x2={to.x + 12}
                    y2={to.y + 8}
                    stroke="currentColor"
                    className="text-dash-cyan"
                    strokeWidth="0.4"
                  />
                );
              })}
            </svg>
            {nodes.length === 0 ? (
              <p className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted">
                Click a tool, or drag a tile once it is on the canvas. Then click Out and In to wire them.
              </p>
            ) : null}
            {nodes.map((node) => (
              <div
                key={node.id}
                onPointerDown={(event) => {
                  if ((event.target as HTMLElement).closest("button")) return;
                  onDrag(node.id, event);
                }}
                className="absolute w-40 cursor-grab rounded-md border border-card-border bg-surface-panel p-2 shadow-lg active:cursor-grabbing"
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
              >
                <p className="font-heading text-sm font-semibold text-heading">{tileName(node.id)}</p>
                <div className="mt-2 flex gap-1">
                  <button
                    type="button"
                    onClick={() => setArmed(node.id)}
                    className={`cursor-pointer rounded px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                      armed === node.id ? "bg-dash-cyan text-black" : "bg-dash-cyan/15 text-dash-cyan"
                    }`}
                  >
                    Out
                  </button>
                  <button
                    type="button"
                    onClick={() => wireTo(node.id)}
                    className="cursor-pointer rounded bg-dash-green/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-dash-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                  >
                    In
                  </button>
                </div>
              </div>
            ))}
          </div>
          {edges.length > 0 ? (
            <ul className="mt-2 flex flex-wrap gap-2">
              {edges.map((edge) => (
                <li key={`${edge.from}-${edge.to}`}>
                  <button
                    type="button"
                    onClick={() =>
                      setEdges((current) =>
                        current.filter((item) => item.from !== edge.from || item.to !== edge.to),
                      )
                    }
                    className="cursor-pointer rounded-full border border-card-border px-2 py-1 font-mono text-[10px] text-muted transition-colors duration-200 hover:border-dash-cyan hover:text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
                  >
                    {tileName(edge.from)} → {tileName(edge.to)} · cut
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </section>

        <aside className="dashboard-panel min-w-0 p-4">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Review</h2>
          <p className="mt-3 font-heading text-xl font-semibold text-heading">{review.title}</p>
          <ul className="mt-3 space-y-2">
            {review.lines.map((line) => (
              <li key={line} className="text-sm leading-relaxed text-muted">
                {line}
              </li>
            ))}
          </ul>
          <p
            className={`mt-4 font-mono text-xs uppercase tracking-[0.14em] ${
              verdict.firing ? "text-amber-300" : "text-dash-green"
            }`}
            role="status"
            aria-live="polite"
          >
            {verdict.title}
          </p>
          <p className="mt-1 text-sm text-muted">{verdict.detail}</p>
        </aside>
      </div>

      <section className="dashboard-panel min-w-0 p-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Workload</h2>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Generated file">
            {(
              [
                ["yaml", "YAML"],
                ["terraform", "Terraform"],
                ["test", "Alert test"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={mode === id}
                onClick={() => selectMode(id)}
                className={`cursor-pointer rounded-md border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan ${
                  mode === id
                    ? "border-dash-green/50 bg-dash-green/10 text-dash-green"
                    : "border-card-border text-muted hover:border-dash-cyan hover:text-heading"
                }`}
              >
                {label}
              </button>
            ))}
            <button
              type="button"
              onClick={copyOutput}
              className="cursor-pointer rounded-md border border-card-border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted transition-colors duration-200 hover:border-dash-cyan hover:text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {(
            [
              ["name", "Name"],
              ["namespace", "Namespace"],
              ["image", "Image"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="block min-w-0">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted">{label}</span>
              <input
                value={spec[key]}
                autoComplete="off"
                spellCheck={false}
                onChange={(event) => setSpec((current) => ({ ...current, [key]: event.target.value }))}
                className="mt-1 w-full rounded-md border border-card-border bg-surface-deep px-3 py-2 font-mono text-sm text-heading transition-colors duration-200 focus-visible:border-dash-cyan focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
              />
            </label>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <Slider label="Replicas" min={1} max={20} value={spec.replicas} onChange={(value) => setSpec((current) => ({ ...current, replicas: value }))} />
          <Slider label="Page above (ms)" min={50} max={2000} step={10} value={spec.thresholdMs} onChange={(value) => setSpec((current) => ({ ...current, thresholdMs: value }))} />
          <Slider label="Sample latency (ms)" min={0} max={2000} step={10} value={spec.sampleMs} onChange={(value) => setSpec((current) => ({ ...current, sampleMs: value }))} />
        </div>
        {issues.length > 0 ? (
          <ul className="mt-3 space-y-1">
            {issues.map((issue) => (
              <li key={issue} className="text-xs text-amber-300">
                {issue}
              </li>
            ))}
          </ul>
        ) : null}
        <pre className="mt-4 max-h-80 overflow-auto rounded-md bg-surface-deep p-3 font-mono text-[11px] leading-relaxed text-heading/90 sm:text-xs">
          {output}
        </pre>
      </section>

      <section
        className="overflow-hidden rounded-lg border border-card-border bg-surface-deep font-mono text-sm"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center justify-between gap-3 border-b border-card-border px-4 py-2.5">
          <span className="text-[10px] uppercase tracking-[0.2em] text-muted">Terminal</span>
          <span className="text-[10px] text-muted">add, wire, preset, or type a field</span>
        </div>
        <div ref={scrollerRef} className="max-h-56 space-y-3 overflow-y-auto p-4">
          {entries.map((entry, index) => (
            <div key={`${entry.input}-${index}`}>
              <p className="text-xs text-dash-cyan sm:text-sm">
                <span className="text-dash-green">&gt;</span> {entry.input}
              </p>
              {entry.output.map((line) => (
                <p key={line} className="mt-1 text-xs leading-relaxed text-heading/90 sm:text-sm">
                  {line}
                </p>
              ))}
            </div>
          ))}
          <label className="flex items-center gap-2 text-xs text-dash-cyan sm:text-sm">
            <span className="text-dash-green">&gt;</span>
            <input
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onTerminalKey}
              aria-label="Play terminal. Add tiles, wire them, or change the workload."
              autoComplete="off"
              spellCheck={false}
              className="min-w-0 flex-1 bg-transparent text-heading outline-none"
            />
          </label>
        </div>
      </section>
    </div>
  );
}

function Slider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
}: {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: string;
  onChange: (value: string) => void;
}) {
  const numeric = Number(value);
  const safe = Number.isFinite(numeric) ? numeric : min;
  return (
    <label className="block min-w-0">
      <span className="flex items-baseline justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
        {label}
        <span className="text-heading">{value}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={safe}
        onChange={(event) => onChange(event.target.value)}
        className="mt-2 w-full cursor-pointer accent-cyan-400"
      />
    </label>
  );
}
