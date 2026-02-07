import { links } from "../data/portfolio.js";

const ContactSection = () => {
  return (
    <section id="contact" className="section-shell space-y-10 pb-20">
      <div className="space-y-3">
        <p className="text-neon-300 text-sm uppercase eyebrow">Contact</p>
        <h2 className="section-title">Open for focused engineering work</h2>
        <p className="section-lead max-w-2xl">
          Open to internships and system-building projects in data engineering, ML pipelines, and
          software reliability. I keep communication structured and transparent.
        </p>
      </div>
      <div className="grid lg:grid-cols-[1fr_0.8fr] gap-8">
        <form
          className="hero-panel space-y-4 hover-lift"
          onSubmit={(event) => event.preventDefault()}
        >
          <div>
            <label className="text-sm text-white/60" htmlFor="name">Your Name</label>
            <input
              id="name"
              type="text"
              placeholder="Shashank Shukla"
              className="input-field"
            />
          </div>
          <div>
            <label className="text-sm text-white/60" htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              placeholder="you@email.com"
              className="input-field"
            />
          </div>
          <div>
            <label className="text-sm text-white/60" htmlFor="message">Message</label>
            <textarea
              id="message"
              rows="4"
              placeholder="Tell me about the opportunity or collaboration..."
              className="input-field"
            />
          </div>
          <button
            type="submit"
            className="w-full btn-primary"
          >
            Send Request
          </button>
        </form>
        <div className="space-y-4">
          <div className="hero-panel space-y-3 hover-lift">
            <h3 className="font-display text-2xl">Connect</h3>
            <p className="text-white/70">
              Prefer a direct reach-out? Choose the channel that works best.
            </p>
            <div className="space-y-3">
              <a
                className="flex items-center gap-3 text-white/70 hover:text-neon-300 transition"
                href="shashankshukla187@gmail.com"

              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-800/70 border border-white/5">
                  @
                </span>
                Email
              </a>
              <a
                className="flex items-center gap-3 text-white/70 hover:text-neon-300 transition"
                href={links.github}
                target="_blank"
                rel="noreferrer"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-800/70 border border-white/5">
                  GH
                </span>
                GitHub
              </a>
              <a
                className="flex items-center gap-3 text-white/70 hover:text-neon-300 transition"
                href="www.linkedin.com/in/shashank-shukla-a7a4362b2"
                target="_blank"
                rel="noreferrer"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-800/70 border border-white/5">
                  in
                </span>
                LinkedIn
              </a>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-6">
            <p className="text-white/60 text-sm">
              I value clear scopes, clean documentation, and measurable impact. Happy to share
              case studies or walk through system decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
