import { LogoMark } from "./logo-mark";

const links = [
  { href: "#services", label: "Services" },
  { href: "#experience", label: "Experience" },
  { href: "#pricing", label: "Investment" },
];

export function SiteNav() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-border nav-blur bg-background/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-3">
          <LogoMark />
          <span className="font-display text-xl font-medium uppercase tracking-tight">
            Bottled Lightning Studios
          </span>
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium uppercase tracking-widest text-muted-foreground md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-primary">
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="flex items-center gap-2 rounded-sm py-2 pl-2 pr-3 text-sm text-primary ring-1 ring-primary transition-colors hover:bg-primary/10"
          >
            <svg
              className="size-4 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25"
              />
            </svg>
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
