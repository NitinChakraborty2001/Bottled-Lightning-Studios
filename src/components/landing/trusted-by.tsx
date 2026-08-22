const partners = [
  "LUCASFILM GAMES",
  "KRAFTON, INC.",
  "2K GAMES",
  "ACCELBYTE",
  "STRIKING DISTANCE STUDIOS",
  "MIDWEST GAMES",
];

export function TrustedBy() {
  return (
    <section className="bg-surface-deep py-20">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-12 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Trusted Strategic Partners &rarr;
        </p>
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-50 contrast-125 grayscale md:gap-24">
          {partners.map((partner) => (
            <span key={partner} className="font-display text-xl font-semibold">
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
