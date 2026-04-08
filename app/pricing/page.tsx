export const dynamic = 'force-dynamic';

import AuroraHero from "@/components/AuroraHero";
import PricingTable from "@/components/PricingTable";
import PricingComparisonTable from "@/components/PricingComparisonTable";
import SectionHeader from "@/components/SectionHeader";
import CTASparkles from "@/components/CTASparkles";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function PricingPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up">
        <AuroraHero />
      </div>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <PricingTable
              headline="Compare memberships"
              subheadline="Most students see the best progress with 3 classes/week (Unlimited)."
              tiers={[
                {
                  name: "Drop-In",
                  price: "$24",
                  period: "per class",
                  description: "Best for occasional visits.",
                  features: ["Any yoga or mat pilates class", "7-day booking window", "Mat rental available ($3)"],
                  ctaLabel: "Book a Class",
                  ctaHref: "/schedule",
                },
                {
                  name: "8-Class Pack",
                  price: "$168",
                  period: "per pack",
                  description: "Great for 1–2x/week consistency.",
                  features: ["Valid for 60 days", "Shareable with a friend", "Priority waitlist"],
                  ctaLabel: "Choose Pack",
                  ctaHref: "/pricing",
                },
                {
                  name: "Unlimited",
                  price: "$189",
                  period: "per month",
                  description: "Best value for 3+ classes/week.",
                  features: ["Unlimited yoga + pilates", "14-day booking window", "2 guest passes/month", "10% off workshops"],
                  ctaLabel: "Go Unlimited",
                  ctaHref: "/contact",
                  highlighted: true,
                },
              ]}
            />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeader />
            <PricingComparisonTable />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <CTASparkles
              title="Ready to feel the difference in 30 days?"
              subtitle="Start with a free trial class, then choose the plan that keeps you consistent."
              ctaLabel="Book Free Trial"
              ctaHref="/contact"
              secondaryCtaLabel="Meet Instructors"
              secondaryCtaHref="/about"
            />
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
