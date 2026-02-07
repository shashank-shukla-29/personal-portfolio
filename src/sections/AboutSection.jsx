import { motion, useReducedMotion } from "framer-motion";
import { profile } from "../data/portfolio.js";

const AboutSection = () => {
  const reduceMotion = useReducedMotion();
  return (
    <section id="about" className="section-shell grid lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
      <div className="space-y-5">
        <p className="text-neon-300 text-sm uppercase eyebrow">About</p>
        <h2 className="section-title">Engineering that favors stability over noise</h2>
        <p className="section-lead">{profile.summary}</p>
        <p className="section-lead">
          I prioritize data lineage, monitoring, and documentation so systems stay transparent as
          they scale. Every build is a chance to refine fundamentals and make decisions visible.
        </p>
        <div className="grid grid-cols-2 gap-4 pt-2 text-sm text-white/70">
          <div className="glass-card rounded-2xl p-4 hover-lift">
            <p className="text-white/50 text-xs uppercase tracking-[0.3em]">Now</p>
            <p className="mt-2">Azure data pipelines + ML evaluation</p>
          </div>
          <div className="glass-card rounded-2xl p-4 hover-lift">
            <p className="text-white/50 text-xs uppercase tracking-[0.3em]">Next</p>
            <p className="mt-2">System design + reliability practices</p>
          </div>
        </div>
      </div>
      <motion.div
        whileHover={reduceMotion ? undefined : { rotateX: 6, rotateY: -6 }}
        transition={{ type: "spring", stiffness: 120, damping: 14 }}
        className="glass-card card-elevated rounded-3xl p-8 neon-outline shadow-card transform-gpu preserve-3d"
      >
        <div className="space-y-4">
          <h3 className="font-display text-2xl">System-Level Builder</h3>
          <p className="text-white/70 leading-relaxed">
            I build with a system owner mindset: define inputs, track quality, expose metrics, and
            optimize for long-term clarity.
          </p>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-2xl bg-ink-800/70 border border-white/5">
              <p className="text-white/60">Focus</p>
              <p className="text-neon-300 font-semibold">Data Systems + ML</p>
            </div>
            <div className="p-4 rounded-2xl bg-ink-800/70 border border-white/5">
              <p className="text-white/60">Mindset</p>
              <p className="text-neon-300 font-semibold">Reliability First</p>
            </div>
            <div className="p-4 rounded-2xl bg-ink-800/70 border border-white/5">
              <p className="text-white/60">Style</p>
              <p className="text-neon-300 font-semibold">Minimal + Observable</p>
            </div>
            <div className="p-4 rounded-2xl bg-ink-800/70 border border-white/5">
              <p className="text-white/60">Goal</p>
              <p className="text-neon-300 font-semibold">SDE / Data Intern</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default AboutSection;
