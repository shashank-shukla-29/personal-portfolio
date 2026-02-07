import { journey } from "../data/portfolio.js";

const JourneySection = () => {
  return (
    <section id="journey" className="section-shell space-y-10">
      <div className="space-y-3">
        <p className="text-neon-300 text-sm uppercase eyebrow">Journey</p>
        <h2 className="section-title">From fundamentals to system ownership</h2>
        <p className="section-lead max-w-2xl">
          A progression through core CS, disciplined problem solving, and the systems mindset
          required for data engineering.
        </p>
      </div>
      <div className="relative space-y-6 pl-6">
        <div className="absolute left-2 top-2 h-[calc(100%-8px)] w-px bg-white/10" aria-hidden />
        {journey.map((item) => (
          <div key={item.year} className="relative glass-card card-elevated rounded-2xl p-6 hover-lift">
            <span className="absolute -left-3 top-6 h-3 w-3 rounded-full bg-neon-500 shadow-glow" />
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-neon-300 font-semibold text-lg">{item.year}</span>
              <span className="text-white/80 font-medium">{item.title}</span>
            </div>
            <p className="mt-3 text-white/65 leading-relaxed">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default JourneySection;
