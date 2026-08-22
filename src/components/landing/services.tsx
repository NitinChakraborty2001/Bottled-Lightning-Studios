const services = [
  {
    tag: "01 / ENGAGEMENT",
    title: "Ignite Player Passion",
    body: "We dissect your game's core loop, identify friction points, and craft compelling content updates that keep users coming back for more.",
  },
  {
    tag: "02 / MONETIZATION",
    title: "Unlock Revenue Potential",
    body: "Ethical, player-centric monetization strategies — optimized in-app purchases, subscription models, and ad tuning — that add value instead of taking it.",
  },
  {
    tag: "03 / PIPELINE",
    title: "Deliver On Time, Under Budget",
    body: "We assess your workflows, identify bottlenecks, and implement industry-proven methodologies so your game reaches players faster with resources to spare.",
  },
  {
    tag: "04 / QUALITY",
    title: "Garner Acclaim",
    body: "We work closely with your team to refine gameplay, polish visuals, and ensure a seamless experience that delights players and critics alike.",
  },
  {
    tag: "05 / CAPITAL",
    title: "Secure Your Future",
    body: "We craft a compelling pitch around your project's market potential and connect you with the investors and partners who can fuel your growth.",
  },
];

export function Services() {
  return (
    <section id="services" className="py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20">
          <h2 className="mb-6 text-balance font-display text-4xl font-medium leading-tight md:text-5xl">
            Strategic Intervention
            <br />
            <span className="text-muted-foreground">Tailored For The Industry!</span>
          </h2>
        </div>

        <div className="grid gap-px border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.tag} className="group bg-background p-10 reveal">
              <span className="mb-6 block font-display text-sm font-medium text-primary">
                {service.tag}
              </span>
              <h3 className="mb-4 text-2xl font-medium transition-colors group-hover:text-primary">
                {service.title}
              </h3>
              <p className="max-w-[40ch] text-pretty text-sm leading-relaxed text-muted-foreground">
                {service.body}
              </p>
            </div>
          ))}

          <div className="flex items-center bg-surface/50 p-10">
            <a href="#contact" className="group flex items-center gap-2 text-primary">
              <span className="text-lg font-medium">Request Specialized Audit</span>
              <svg
                className="size-4 transition-transform group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
