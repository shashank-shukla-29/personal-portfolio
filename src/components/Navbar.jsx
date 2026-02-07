import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Systems", href: "#projects" },
  { label: "Certs", href: "#certifications" },
  { label: "Journey", href: "#journey" },
  { label: "Contact", href: "#contact" }
];

const Navbar = () => {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState("top");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 20 });

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0.1 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={reduceMotion ? false : { y: -40, opacity: 0 }}
      animate={reduceMotion ? undefined : { y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-30 relative backdrop-blur-xl bg-ink-900/90 border-b border-white/5"
    >
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden />
      <nav className="flex items-center justify-between px-6 sm:px-10 lg:px-16 py-4 max-w-6xl mx-auto">
        <a
          href="#top"
          className="font-display text-lg tracking-wide focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-300"
        >
          Shashank<span className="text-neon-500">.</span>
        </a>
        <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.28em] text-white/60">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative hover:text-neon-300 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neon-300 ${
                activeId === link.href.replace("#", "") ? "text-neon-300" : ""
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-3 left-0 h-[2px] w-full rounded-full bg-neon-500 transition-opacity ${
                  activeId === link.href.replace("#", "") ? "opacity-100" : "opacity-0"
                }`}
                aria-hidden
              />
            </a>
          ))}
        </div>
        <a href="#contact" className="btn-secondary text-sm">
          Let's Connect
        </a>
      </nav>
    </motion.header>
  );
};

export default Navbar;
