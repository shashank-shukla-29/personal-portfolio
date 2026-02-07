import { lazy, Suspense } from "react";
import { useReducedMotion } from "framer-motion";
import { skills } from "../data/portfolio.js";

const SkillsCanvas = lazy(() => import("../components/SkillsCanvas.jsx"));

const highlightNodes = [
  "Pipelines",
  "SQL",
  "Azure",
  "ML Ops",
  "Python",
  "DSA",
  "Testing",
  "Observability"
];

const SkillsSection = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="section-shell space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="text-neon-300 text-sm uppercase eyebrow">Skills</p>
          <h2 className="section-title">Skills that keep systems reliable</h2>
        </div>
        <p className="section-lead max-w-xl">
          My stack centers on data reliability, reproducible ML workflows, and software
          fundamentals that make systems trustworthy at scale. Grouped by Data, ML, and Software.
        </p>
      </div>
      <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
        <div className="hero-panel space-y-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-white/50">
            <span>Skill Map</span>
            <span className="text-neon-300">Live Context</span>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-ink-900/70">
            <Suspense fallback={<div className="h-[280px] w-full rounded-2xl bg-ink-800/70" />}>
              <SkillsCanvas nodes={highlightNodes} reduceMotion={reduceMotion} />
            </Suspense>
          </div>
          <div className="text-sm text-white/60">
            Contextual map of the skills I apply most in data systems and ML projects.
          </div>
          <div className="accent-line" />
        </div>
        <div className="space-y-6">
          {skills.map((group) => (
            <div key={group.title} className="glass-card rounded-2xl p-5 hover-lift">
              <p className="text-neon-300 uppercase tracking-[0.25em] text-xs">{group.title}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="chip text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
