"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { HERO_TERMINAL_LINES } from "@/lib/cv-content";

export default function HeroTerminal() {
  const reducedMotion = useReducedMotion() ?? false;
  const [visibleLines, setVisibleLines] = useState(
    reducedMotion ? HERO_TERMINAL_LINES.length : 0,
  );
  const [charCounts, setCharCounts] = useState<number[]>(
    reducedMotion
      ? HERO_TERMINAL_LINES.map((l) => l.text.length)
      : HERO_TERMINAL_LINES.map(() => 0),
  );
  const [activeLine, setActiveLine] = useState(reducedMotion ? -1 : 0);

  useEffect(() => {
    if (reducedMotion) return;

    const timers: ReturnType<typeof setTimeout>[] = [];

    HERO_TERMINAL_LINES.forEach((line, lineIdx) => {
      timers.push(
        setTimeout(() => {
          setVisibleLines(lineIdx + 1);
          setActiveLine(lineIdx);

          for (let c = 0; c <= line.text.length; c++) {
            timers.push(
              setTimeout(() => {
                setCharCounts((prev) => {
                  const next = [...prev];
                  next[lineIdx] = c;
                  return next;
                });
              }, c * 18),
            );
          }
        }, line.delay),
      );
    });

    return () => timers.forEach(clearTimeout);
  }, [reducedMotion]);

  return (
    <div className="overflow-hidden rounded-lg border border-card-border bg-surface-deep font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-card-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-dash-green/80" />
        <span className="ml-2 text-[10px] text-muted">terminal — zsh</span>
      </div>
      <div className="space-y-4 p-4">
        {HERO_TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
          <div key={line.prompt}>
            <p className="text-dash-cyan/80 text-xs sm:text-sm">{line.prompt}</p>
            <p className="mt-1 text-xs leading-relaxed text-heading/90 sm:text-sm">
              {line.text.slice(0, charCounts[i])}
              {activeLine === i && charCounts[i] < line.text.length && (
                <span className="cursor-blink text-dash-green">▊</span>
              )}
            </p>
          </div>
        ))}
        {visibleLines >= HERO_TERMINAL_LINES.length && (
          <p className="text-dash-cyan text-xs sm:text-sm">
            <span className="text-dash-green">$</span>{" "}
            <span className="cursor-blink">▊</span>
          </p>
        )}
      </div>
    </div>
  );
}
