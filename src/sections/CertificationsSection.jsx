import { certifications } from "../data/portfolio.js";

const CertificationsSection = () => {
  return (
    <section id="certifications" className="section-shell space-y-10">
      <div className="space-y-3">
        <p className="text-neon-300 text-sm uppercase eyebrow">Certifications</p>
        <h2 className="section-title">Validated cloud expertise</h2>
        <p className="section-lead max-w-2xl">
          Formal credentials that confirm cloud fundamentals and system architecture knowledge.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((cert) => (
          <article
            key={cert.name}
            className="glass-card card-elevated rounded-3xl p-6 space-y-3 hover-lift"
          >
            <p className="text-white/60 uppercase tracking-[0.2em] text-[0.65rem]">
              {cert.issuer}
            </p>
            <h3 className="font-display text-xl">{cert.name}</h3>
            <p className="text-white/70 text-sm leading-relaxed">{cert.note}</p>
            <div className="accent-line" />
          </article>
        ))}
      </div>
    </section>
  );
};

export default CertificationsSection;
