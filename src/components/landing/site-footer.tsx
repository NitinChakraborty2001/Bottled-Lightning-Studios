import { LogoMark } from "./logo-mark";

const items = [
  {
    q: "Strategic direction, not execution.",
    a: "Services center on high-level architecture, team mentoring, pitch strategy, and pipeline de-risking — not hands-on daily code implementation or managing routine agile sprints.",
    open: true,
  },
  {
    q: "Asynchronous & scheduled access.",
    a: "Reviews and strategic queries are handled via dedicated Slack/email channels with a guaranteed 24–48 hour turnaround, paired with fixed weekly or biweekly executive syncs.",
  },
  {
    q: "Capped client capacity.",
    a: "Retainer availability is strictly limited to a small cohort of studios per quarter, guaranteeing direct, undelegated executive leadership from an industry veteran.",
  },
  {
    q: "Clear mutual exit terms.",
    a: "Retainers operate on month-to-month or quarterly cycles with straightforward 30-day notice periods, keeping engagements aligned with your funding and production milestones.",
  },
  {
    q: "What types of developers and publishers do you work with?",
    a: "We work with game developers and publishers of all sizes, from independent studios to established companies, across a wide range of genres and platforms.",
  },
  {
    q: "How do you ensure confidentiality?",
    a: "We sign non-disclosure agreements with our clients and maintain strict internal policies to protect sensitive information.",
  },
  {
    q: "Can you assist with securing funding?",
    a: "Yes. We guide clients on creating compelling pitch materials, connecting with potential investors, and exploring grants, crowdfunding, and publishing deals.",
  },
  {
    q: "How long does a typical engagement last?",
    a: "It varies with scope — from a few weeks for a targeted analysis to several months for a comprehensive business development strategy implementation.",
  },
];

export function SiteFooter() {
  return (
    <footer id="contact" className="border-t border-border bg-surface-deep pb-12 pt-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-32 grid gap-24 lg:grid-cols-2">
          <div>
            <h2 className="mb-12 font-display text-3xl font-medium">Operational Parameters:</h2>
            <div className="space-y-6">
              {items.map((item) => (
                <details
                  key={item.q}
                  className="group border-b border-border pb-6"
                  open={item.open}
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
                    <span className="font-medium">{item.q}</span>
                    <span className="text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-[48ch] text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-12 font-display text-3xl font-medium">Secure Your Slot &rarr;</h2>
            <div className="rounded-xl bg-surface/50 p-8 ring-1 ring-border">
              <div className="mb-8 space-y-6">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    E-Mail Address:
                  </span>
                  <a
                    href="mailto:info@bl-studios.com"
                    className="text-lg transition-colors hover:text-primary"
                  >
                    info@bl-studios.com
                  </a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    Contact Number:
                  </span>
                  <a
                    href="tel:+14154195257"
                    className="text-lg transition-colors hover:text-primary"
                  >
                    +1 (415) 419-5257
                  </a>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    Office Address:
                  </span>
                  <a
                    href="https://maps.app.goo.gl/gHNKHxaFaJVPCV4K9"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-lg text-muted-foreground transition-colors hover:text-primary"
                  >
                    PO Box 456, Little River, California, 95456.
                  </a>
                </div>
              </div>
              <a
                href="mailto:info@bl-studios.com?subject=Engagement%20Enquiry"
                className="block w-full rounded-sm bg-primary py-4 text-center text-xs font-semibold uppercase tracking-widest text-primary-foreground"
              >
                Request Engagement Details
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-8 border-t border-border pt-12 md:flex-row">
          <div className="flex items-center gap-3 grayscale">
            <LogoMark muted />
            <span className="font-display text-sm font-medium uppercase tracking-tight text-muted-foreground">
              Bottled Lightning Studios
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            Copyright © {new Date().getFullYear()} Bottled Lightning Studios - All Rights Reserved!
            · Powered By <a href="https://www.nexadigitalservices.agency">Nexa</a>, A Digital Agency
            By <a href="https://www.linkedin.com/in/NitinChakraborty2001/">Nitin Chakraborty</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
