"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { HERO_STATS, type HeroStat } from "@/lib/cv-content";

function StatCard({
  stat,
  index,
}: {
  stat: HeroStat;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reducedMotion = useReducedMotion() ?? false;
  const [display, setDisplay] = useState(0);

  const isAnimated = stat.value !== undefined;

  useEffect(() => {
    if (!inView || !isAnimated || stat.value === undefined) return;

    if (reducedMotion) {
      setDisplay(stat.value);
      return;
    }

    const controls = animate(0, stat.value, {
      duration: 2,
      delay: index * 0.15,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(v),
    });

    return () => controls.stop();
  }, [inView, stat.value, index, reducedMotion, isAnimated]);

  const formatted = isAnimated
    ? stat.decimals && stat.decimals > 0
      ? display.toFixed(stat.decimals)
      : Math.round(display)
    : stat.display;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="dashboard-panel border-t-2 border-t-dash-cyan-soft/45 px-4 py-4 text-center"
    >
      <p className="font-mono text-2xl font-bold text-dash-green-soft sm:text-3xl">
        {formatted}
        {isAnimated ? stat.suffix : ""}
      </p>
      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-muted sm:text-xs">
        {stat.label}
      </p>
    </motion.div>
  );
}

export default function HeroStats() {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {HERO_STATS.map((stat, i) => (
        <StatCard key={stat.label} stat={stat} index={i} />
      ))}
    </div>
  );
}
