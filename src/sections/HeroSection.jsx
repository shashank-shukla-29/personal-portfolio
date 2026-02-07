import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { profile, projects } from "../data/portfolio.js";

const HeroCanvas = lazy(() => import("../components/HeroCanvas.jsx"));

const HeroSection = () => {
  const reduceMotion = useReducedMotion();
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const cores = navigator.hardwareConcurrency || 8;
    const memory = navigator.deviceMemory || 8;
    const prefersLow = cores <= 4 || memory <= 4;
    setLowPower(prefersLow);
  }, []);

  const stats = useMemo(
    () => [
      { label: "Systems", value: `${projects.length}+ builds` },
      { label: "Focus", value: "Data Engineering + ML" },
      { label: "Role", value: "Aspiring Software Engineer" }
    ],
    []
  );

  return (
    <section id="top" className="section-shell pt-20 lg:pt-28">
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <div className="space-y-7">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-neon-300 uppercase eyebrow text-xs"
          >
            System-First Portfolio
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl leading-tight"
          >
            Hi, I am <span className="text-neon-500">Shashank Shukla</span>.
          </motion.h1>
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="section-lead max-w-xl"
          >
            I build reliable data systems, ML pipelines, and software development workflows that
            turn noisy inputs into clear, trustworthy decisions. Focused on data engineering,
            software development, cloud fundamentals, and system-level thinking.
          </motion.p>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#projects" className="btn-primary">
              View Systems
            </a>
            <a href="#contact" className="btn-secondary">
              Contact
            </a>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {stats.map((item) => (
              <div key={item.label} className="stat-card hover-lift">
                <p className="text-white/50 text-xs uppercase tracking-[0.3em]">
                  {item.label}
                </p>
                <p className="mt-2 text-white/80 text-sm">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="text-white/50 text-sm">
            {profile.name} - {profile.title}
          </p>
        </div>
        <div className="hero-panel space-y-4">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-white/50">
            <span>System Flow</span>
            <span className="text-neon-300">Low-Profile Render</span>
          </div>
          <div className="rounded-2xl overflow-hidden border border-white/10 bg-ink-900/70">
            <Suspense fallback={<div className="h-[280px] w-full rounded-2xl bg-ink-800/70" />}>
              <HeroCanvas reduceMotion={reduceMotion} lowPower={lowPower} />
            </Suspense>
          </div>
          <div className="text-sm text-white/60">
            Abstract data routing with stable nodes, queues, and monitored handoffs.
          </div>
          <div className="accent-line" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
