const pillars = [
  {
    tag: "01.",
    title: "Knowledge & Industry Experience",
    body: "Experienced game developers and business professionals with a deep understanding of the video game industry and its intricacies.",
  },
  {
    tag: "02.",
    title: "Customized Solutions",
    body: "Personalized strategies and solutions that precisely meet the unique needs and goals of each client.",
  },
  {
    tag: "03.",
    title: "Global Network Of Contacts",
    body: "A vast network of industry contacts connecting clients with publishers, investors, and other valuable resources.",
  },
  {
    tag: "04.",
    title: "Documented Successes",
    body: "Previous achievements and references that prove our ability to deliver specific, measurable results.",
  },
];

export function WhyUs() {
  return (
    <section id="experience" className="border-t border-border py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="mb-6 font-display text-4xl font-medium leading-tight md:text-5xl">
              Why Choose
              <br />
              <span className="text-muted-foreground">Bottled Lightning Studios?</span>
            </h2>
            <p className="mb-8 max-w-[52ch] text-pretty leading-relaxed text-muted-foreground">
              Our mission is to empower game developers and publishers to thrive in a dynamic and
              competitive industry. Through our global network and comprehensive consulting
              services, we unlock new opportunities and drive innovation in the gaming world.
            </p>
            <p className="max-w-[52ch] text-pretty leading-relaxed text-muted-foreground">
              Our core values are rooted in integrity, innovation, and partnership — with a proven
              track record and an absolute commitment to confidentiality on every engagement.
            </p>
            <p className="mt-10 text-xs uppercase tracking-widest text-primary">
              Led By Mark James — 30+ Years In Development & Publishing.
            </p>
          </div>

          <div className="grid gap-px border border-border bg-border sm:grid-cols-2">
            {pillars.map((pillar) => (
              <div key={pillar.tag} className="bg-background p-8 reveal">
                <span className="mb-6 block font-display text-sm font-medium text-primary">
                  {pillar.tag}
                </span>
                <h3 className="mb-3 text-lg font-medium">{pillar.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
