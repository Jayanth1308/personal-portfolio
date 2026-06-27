"use client";

import AnimatedSection from "./AnimatedSection";
import SectionHeader from "./SectionHeader";

export default function EducationSection() {
  return (
    <AnimatedSection id="education">
      <SectionHeader label="Background" title="Education" />

      <div className="card-panel card-panel-hover p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <p className="font-heading text-base font-semibold text-heading sm:text-lg">
            Bachelor of Engineering – Robotics and Automation
          </p>
          <p className="font-mono text-sm text-muted">Nov 2020 – May 2024</p>
        </div>
        <p className="mt-2 text-sm text-muted">United Institute of Technology</p>
      </div>
    </AnimatedSection>
  );
}
