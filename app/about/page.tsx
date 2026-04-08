export const dynamic = 'force-dynamic';

import AuroraHero from "@/components/AuroraHero";
import TeamGrid from "@/components/TeamGrid";
import Card from "@/components/ui/card";
import CTASparkles from "@/components/CTASparkles";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function AboutPage() {
  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up">
        <AuroraHero />
      </div>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-6 md:gap-8">
            <Card className="rounded-xl border border-border bg-card p-6 shadow-sm card-hover">
              <h3 className="text-2xl font-semibold text-foreground">Coaching-first</h3>
              <p className="mt-3 text-muted-foreground">
                We teach alignment and progressions so you build strength safely and confidently.
              </p>
            </Card>
            <Card className="rounded-xl border border-border bg-card p-6 shadow-sm card-hover">
              <h3 className="text-2xl font-semibold text-foreground">Balanced training</h3>
              <p className="mt-3 text-muted-foreground">
                Yoga for strength, Pilates for core, and mobility for recovery and longevity.
              </p>
            </Card>
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <TeamGrid
              headline="Instructor team"
              subheadline="Experienced, certified, and obsessed with good movement."
              members={[
                {
                  name: "Maya Patel",
                  title: "Studio Director • RYT-500",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577370/site-images/team-people/10375912.jpg",
                  bio: "Heated Vinyasa + strength sequencing.",
                },
                {
                  name: "Jordan Lee",
                  title: "Pilates Lead • NASM-CPT",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577327/site-images/team-people/12899112.jpg",
                  bio: "Core mechanics + posture.",
                },
                {
                  name: "Sofia Alvarez",
                  title: "Mobility Coach • FRC",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577321/site-images/team-people/1181622.jpg",
                  bio: "Hips/shoulders + recovery.",
                },
                {
                  name: "Evelyn Chen",
                  title: "Yoga • Yin + Restore",
                  imageUrl:
                    "https://res.cloudinary.com/dwc294mzm/image/upload/c_fill,w_1920,h_1080,q_auto:best,g_auto/v1771577357/site-images/team-people/1181738.jpg",
                  bio: "Slow flow + nervous system downshift.",
                },
              ]}
            />
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <CTASparkles
              title="Come see the studio—your first class is free"
              subtitle="We’ll help you pick the right class and set you up with props so you feel confident from day one."
              ctaLabel="Book Free Trial"
              ctaHref="/contact"
              secondaryCtaLabel="View Schedule"
              secondaryCtaHref="/schedule"
            />
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
