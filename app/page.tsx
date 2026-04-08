export const dynamic = 'force-dynamic';

import AuroraHero from "@/components/AuroraHero";
import SectionHeader from "@/components/SectionHeader";
import ClassScheduleTimeline from "@/components/ClassScheduleTimeline";
import TrainerCard from "@/components/TrainerCard";
import PricingTierCard from "@/components/PricingTierCard";
import TransformationBentoGallery from "@/components/TransformationBentoGallery";
import StatsCounter from "@/components/StatsCounter";
import CTASparkles from "@/components/CTASparkles";
import TestimonialsAnimated from "@/components/TestimonialsAnimated";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function HomePage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up">
        <AuroraHero />
      </div>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeader />
            <ClassScheduleTimeline />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeader />
            <TrainerCard />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeader />
            <PricingTierCard />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeader />
            <TransformationBentoGallery />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <StatsCounter />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <CTASparkles
              title="Your first class is on us"
              subtitle="Book a free trial and we’ll help you choose the right class for your goals—strength, mobility, stress relief, or all three."
              ctaLabel="Book Free Trial"
              ctaHref="/contact"
              secondaryCtaLabel="See Schedule"
              secondaryCtaHref="/schedule"
            />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <TestimonialsAnimated
              title="What students say after 4 weeks"
              subtitle="More strength, less stress, and a practice that fits real life."
              testimonials={[
                {
                  quote:
                    "I came for flexibility and stayed for the strength. Maya’s cues are so clear that I finally understand what my body should be doing.",
                  name: "Kara M.",
                  designation: "Power Vinyasa",
                  src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577325/site-images/team-people/10347164.jpg",
                },
                {
                  quote:
                    "Jordan’s Pilates classes fixed my desk posture. My lower back feels better and I’m stronger without feeling beat up.",
                  name: "Devon R.",
                  designation: "Pilates Core + Glutes",
                  src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/1181405.jpg",
                },
                {
                  quote:
                    "The Mobility Reset class is a game changer between lifting days. I move better, recover faster, and sleep deeper.",
                  name: "Alina S.",
                  designation: "Mobility Reset",
                  src: "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577358/site-images/team-people/1181401.jpg",
                },
              ]}
              autoplay
            />
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
