"use client";

import { useEffect, useState } from "react";

type TerminalWindowProps = {
  title: string;
  text: string;
};

export default function TerminalWindow({ title, text }: TerminalWindowProps) {
  const lines = text.split(". ").filter(Boolean).map((l) => (l.endsWith(".") ? l : `${l}.`));
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount < lines.length) {
      const timer = setTimeout(() => setVisibleCount((c) => c + 1), 40);
      return () => clearTimeout(timer);
    }
  }, [visibleCount, lines.length]);

  return (
    <div className="mt-6 overflow-hidden rounded-md border border-card-border bg-surface-terminal">
      <div className="flex items-center gap-2 border-b border-card-border px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-red-500/80" />
        <span className="h-3 w-3 rounded-full bg-amber-400/80" />
        <span className="h-3 w-3 rounded-full bg-green-500/80" />
        <span className="ml-2 font-mono text-xs text-muted">{title}</span>
      </div>
      <div className="space-y-2 p-4 font-mono text-sm leading-relaxed text-heading/85">
        {lines.slice(0, visibleCount).map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>
    </div>
  );
}
