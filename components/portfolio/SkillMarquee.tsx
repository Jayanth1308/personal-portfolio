"use client";

import { useReducedMotion } from "framer-motion";
import { GRID_SKILLS } from "@/lib/skill-grid-data";

const PLAY = new Set([
  "Kubernetes",
  "Terraform",
  "Ansible",
  "YAML",
  "Prometheus",
  "Grafana",
  "Alertmanager",
  "Jenkins",
  "GitHub Actions",
  "HashiCorp Vault",
]);

function hrefFor(name: string) {
  return PLAY.has(name) ? "/play" : "/#stack";
}

export default function SkillMarquee() {
  const reduced = useReducedMotion() ?? false;
  const skills = reduced ? GRID_SKILLS : [...GRID_SKILLS, ...GRID_SKILLS];

  return (
    <div className="skill-marquee relative overflow-hidden border-y border-card-border py-3">
      <ul className={reduced ? "flex flex-wrap gap-2" : "skill-track flex w-max gap-2"}>
        {skills.map((skill, index) => {
          const duplicate = !reduced && index >= GRID_SKILLS.length;
          return (
            <li key={`${skill.name}-${index}`} aria-hidden={duplicate || undefined}>
              <a
                href={hrefFor(skill.name)}
                tabIndex={duplicate ? -1 : 0}
                className="inline-flex cursor-pointer rounded-full border border-card-border px-3 py-1 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-dash-cyan hover:text-heading focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-cyan"
              >
                {skill.name}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
