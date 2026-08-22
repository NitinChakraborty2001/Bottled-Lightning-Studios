import { createFileRoute } from "@tanstack/react-router";

import { Hero } from "@/components/landing/hero";
import { Pricing } from "@/components/landing/pricing";
import { Services } from "@/components/landing/services";
import { SiteFooter } from "@/components/landing/site-footer";
import { SiteNav } from "@/components/landing/site-nav";
import { Stats } from "@/components/landing/stats";
import { Testimonials } from "@/components/landing/testimonials";
import { TrustedBy } from "@/components/landing/trusted-by";
import { WhyUs } from "@/components/landing/why-us";

const title = "Bottled Lightning Studios — Game Industry Consulting";
const description =
  "Elite strategic consulting for game developers and publishers. 30+ years of experience, 50+ titles launched, and $10M+ in additional client revenue.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Bottled Lightning Studios",
          slogan: "Unlock Your Game's Success!",
          description,
          email: "info@bl-studios.com",
          telephone: "+1-415-419-5257",
          founder: { "@type": "Person", name: "Mark James" },
          address: {
            "@type": "PostalAddress",
            streetAddress: "PO Box 456",
            addressLocality: "Little River",
            addressRegion: "CA",
            postalCode: "95456",
            addressCountry: "US",
          },
          hasMap: "https://maps.app.goo.gl/gHNKHxaFaJVPCV4K9",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="bg-background font-sans text-foreground">
      <SiteNav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <TrustedBy />
        <WhyUs />
        <Pricing />
        <Testimonials />
      </main>
      <SiteFooter />
    </div>
  );
}
