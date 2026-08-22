const quotes = [
  {
    quote:
      "Mark possesses a rare blend of technical skills and business acumen, along with the ability to maintain relationships with various external stakeholders with competing priorities. He is very insightful given his many years of experience in development and publishing.",
    initials: "JL",
    name: "Junaili Lie",
    role: "CEO, Accelbyte Inc.",
  },
  {
    quote:
      "It has been an absolute pleasure working with and learning from Mark. His diverse experience from the publisher and developer levels has allowed him to provide thoughtful and robust insights into our most difficult problems.",
    initials: "BK",
    name: "Ben Kvalo",
    role: "CEO, Midwest Games.",
  },
  {
    quote:
      "Mark has been successfully orchestrating very complex projects spread over multiple continents. That certainly requires not only technical mastery but also amazing people skills in multiple cultures.",
    initials: "AK",
    name: "Albert Kim",
    role: "CEO, DoubleMe.",
  },
];

export function Testimonials() {
  return (
    <section className="border-t border-border py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-3">
          {quotes.map((item) => (
            <figure key={item.name} className="space-y-6 reveal">
              <blockquote className="text-pretty text-lg italic leading-relaxed text-foreground/85">
                “{item.quote}”
              </blockquote>
              <figcaption className="flex items-center gap-4">
                <span className="flex size-10 items-center justify-center rounded-full bg-surface text-[10px] font-bold text-muted-foreground">
                  {item.initials}
                </span>
                <span>
                  <span className="block text-sm font-medium">{item.name}</span>
                  <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">
                    {item.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
