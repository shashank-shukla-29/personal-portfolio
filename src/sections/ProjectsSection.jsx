import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/portfolio.js";

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-shell space-y-10">
      <div className="space-y-3">
        <p className="text-neon-300 text-sm uppercase eyebrow">Systems</p>
        <h2 className="section-title">Case studies that show system thinking</h2>
        <p className="section-lead max-w-2xl">
          Each case study captures the real problem, the chosen solution path, and the impact.
          Focused on clarity, reliability, and scale-ready design.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.name} {...project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
