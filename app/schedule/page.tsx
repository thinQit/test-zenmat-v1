export const dynamic = 'force-dynamic';

import AuroraHero from "@/components/AuroraHero";
import SectionHeader from "@/components/SectionHeader";
import WeeklyScheduleGrid from "@/components/WeeklyScheduleGrid";
import Card from "@/components/ui/card";
import CTASparkles from "@/components/CTASparkles";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function SchedulePage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up">
        <AuroraHero />
      </div>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <SectionHeader />
            <WeeklyScheduleGrid />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-6 md:gap-8">
            <Card className="rounded-xl border border-border bg-card p-6 shadow-sm card-hover">
              <h3 className="text-2xl font-semibold text-foreground">Power Vinyasa (Heated)</h3>
              <p className="mt-3 text-muted-foreground">Dynamic flow at ~92°F for strength and endurance.</p>
            </Card>
            <Card className="rounded-xl border border-border bg-card p-6 shadow-sm card-hover">
              <h3 className="text-2xl font-semibold text-foreground">Pilates Core + Glutes</h3>
              <p className="mt-3 text-muted-foreground">Low-impact burn focused on posture and deep core control.</p>
            </Card>
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <CTASparkles
              title="Not sure where to start?"
              subtitle="Tell us your goal and we’ll recommend the best first class—no pressure, just guidance."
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
