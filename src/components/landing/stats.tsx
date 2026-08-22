const stats = [
  { value: "30+", label: "Years Experience" },
  { value: "50+", label: "Games Released" },
  { value: "20+", label: "Companies Helped" },
  { value: "$10M+", label: "Revenue Generated" },
];

export function Stats() {
  return (
    <section className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 reveal">
              <span className="font-display text-4xl font-medium text-primary">{stat.value}</span>
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
