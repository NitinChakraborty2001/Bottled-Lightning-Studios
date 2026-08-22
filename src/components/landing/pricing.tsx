function Check() {
  return (
    <svg
      className="mt-0.5 size-4 shrink-0 text-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  );
}

const tiers = [
  {
    name: "On-Demand & Workshops:",
    blurb: "Targeted, high-impact guidance and fixed-scope deep dives.",
    price: "From $300",
    unit: "/Hour",
    features: [
      "Advisory Calls ($300/hour) — architecture reviews and technical leadership.",
      "Strategy Workshops ($1,200 half day / $2,200 full day).",
      "Studio Technology Audit ($18K–$25K) with a 90-day roadmap.",
    ],
    cta: "Book A Workshop",
    featured: false,
  },
  {
    name: "Advisory Retainer:",
    blurb: "Ongoing alignment for studio founders and executive teams.",
    price: "Custom",
    unit: "/Monthly",
    features: [
      "Bi-weekly executive syncs — 2x 60-minute strategy sessions.",
      "Asynchronous review of decks and roadmaps (24–48h turnaround).",
      "Warm introductions to platform leads, publishers, and partners.",
      "Dedicated email/Slack channel for strategic guidance.",
    ],
    cta: "Inquire Now",
    featured: true,
  },
  {
    name: "Fractional CTO:",
    blurb: "Embedded executive leadership for studios at scale.",
    price: "From $8,000",
    unit: "/Month",
    features: [
      "1–3 days/week of active technology strategy and mentoring.",
      "Architecture, vendor, and platform evaluation oversight.",
      "Direct representation on publisher and investor pitch calls.",
      "Pipeline analysis, team assessments, and milestone de-risking.",
    ],
    cta: "Apply For Fractional CTO",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative overflow-hidden bg-background py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <h2 className="mb-6 font-display text-4xl font-medium md:text-5xl">
            Engagement Models &rarr;
          </h2>
          <p className="mx-auto max-w-[48ch] text-pretty text-muted-foreground">
            Flexible tiers designed for every stage of development, from indie scaling to global
            multi-platform launches.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={
                tier.featured
                  ? "relative flex flex-col rounded-xl bg-surface p-8 ring-1 ring-primary/50"
                  : "flex flex-col rounded-xl glass-panel p-8 ring-1 ring-border"
              }
            >
              {tier.featured ? (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-[10px] font-bold uppercase text-primary-foreground">
                  Recommended
                </span>
              ) : null}
              <h3 className="mb-2 text-xl font-medium">{tier.name}</h3>
              <p className="mb-6 text-sm text-muted-foreground">{tier.blurb}</p>
              <div className="mb-8 font-display text-3xl font-medium">
                {tier.price}
                <span className="font-sans text-sm tracking-normal text-muted-foreground">
                  {tier.unit}
                </span>
              </div>
              <ul className="mb-10 grow space-y-4 text-sm text-muted-foreground">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check />
                    {feature}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={
                  tier.featured
                    ? "w-full rounded-sm bg-primary py-3 text-center text-sm font-medium text-primary-foreground ring-1 ring-primary transition-opacity hover:opacity-90"
                    : "w-full rounded-sm py-3 text-center text-sm font-medium ring-1 ring-border-strong transition-colors hover:bg-surface"
                }
              >
                {tier.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
