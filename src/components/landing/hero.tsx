import heroImage from "@/assets/hero-studio.jpg";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Cinematic dark glass game studio interior lit by cyan light streaks"
          width={1920}
          height={1088}
          className="size-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-background/60" />

      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        <div className="max-w-[70ch]">
          <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Capped Client Capacity — Now Booking
          </p>
          <h1 className="mb-8 text-balance font-display text-5xl font-semibold leading-none md:text-7xl">
            Unlock Your Game's <span className="text-primary">Success!</span>
          </h1>
          <p className="mb-12 max-w-[56ch] text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Level up your project with elite strategic consulting from veterans who have launched
            50+ critically acclaimed titles and generated $10M+ in additional revenue for clients.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-sm bg-primary px-8 py-3 font-medium text-primary-foreground ring-1 ring-primary transition-transform hover:bg-primary/90 active:scale-95"
            >
              Initiate Consultation
            </a>
            <a
              href="#services"
              className="rounded-sm px-8 py-3 text-foreground ring-1 ring-border-strong transition-colors hover:bg-surface"
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
