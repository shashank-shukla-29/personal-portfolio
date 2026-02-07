import { motion, useReducedMotion } from "framer-motion";

const ProjectCard = ({ name, stack, problem, solution, impact, link }) => {
  const reduceMotion = useReducedMotion();
  const hoverMotion = reduceMotion ? {} : { y: -6 };
  return (
    <motion.article
      whileHover={hoverMotion}
      transition={{ type: "spring", stiffness: 150, damping: 15 }}
      className="glass-card card-elevated rounded-3xl p-6 space-y-5 shadow-card border border-white/10 hover-lift hover:border-neon-500/40 hover:shadow-glow"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-xl">{name}</h3>
        <span className="text-xs text-neon-300 uppercase tracking-[0.3em]">Case Study</span>
      </div>
      <div className="space-y-4 text-sm text-white/70 leading-relaxed">
        <p>
          <span className="text-white/60 uppercase tracking-[0.2em] text-[0.65rem]">
            Problem
          </span>
          <span className="block mt-2">{problem}</span>
        </p>
        <p>
          <span className="text-white/60 uppercase tracking-[0.2em] text-[0.65rem]">
            Solution
          </span>
          <span className="block mt-2">{solution}</span>
        </p>
        <p>
          <span className="text-white/60 uppercase tracking-[0.2em] text-[0.65rem]">
            Impact
          </span>
          <span className="block mt-2">{impact}</span>
        </p>
      </div>
      <div>
        <p className="text-white/60 uppercase tracking-[0.2em] text-[0.65rem] mb-3">
          Tech Stack
        </p>
        <div className="flex flex-wrap gap-2">
        {stack.map((tech) => (
          <span
            key={tech}
            className="px-3 py-1 rounded-full bg-ink-800/70 text-xs text-white/70"
          >
            {tech}
          </span>
        ))}
        </div>
      </div>
      <a
        href={link}
        className="text-neon-300 text-sm inline-flex items-center gap-2 hover:text-neon-500 transition"
        target="_blank"
        rel="noreferrer"
      >
        View case study
        <span aria-hidden>-></span>
      </a>
    </motion.article>
  );
};

export default ProjectCard;
