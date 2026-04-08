"use client";

export const dynamic = 'force-dynamic';

import { useState } from "react";
import AuroraHero from "@/components/AuroraHero";
import ContactForm from "@/components/ContactForm";
import CTASparkles from "@/components/CTASparkles";
import RevealOnScroll from "@/components/RevealOnScroll";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-background text-foreground">
      <div className="animate-fade-in-up">
        <AuroraHero />
      </div>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-background animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <ContactForm />
            <div className="mt-6">
              <Button
                className="bg-primary text-primary-foreground transition-all duration-200 hover:scale-105"
                onClick={() => {
                  setSent(true);
                  alert("Thanks! Your trial request has been prepared. We'll follow up within 1 business day.");
                }}
              >
                Submit Trial Request
              </Button>
              {sent && <p className="mt-3 text-sm text-muted-foreground">Request sent successfully.</p>}
            </div>
          </div>
        </section>
      </RevealOnScroll>

      <RevealOnScroll>
        <section className="py-16 md:py-16 bg-muted animate-fade-in-up">
          <div className="mx-auto max-w-7xl px-4">
            <CTASparkles
              title="Want a recommendation before you book?"
              subtitle="Send us your goal and we’ll point you to the best first class and instructor."
              ctaLabel="Email Us"
              ctaHref="mailto:hello@zenmatyoga.com?subject=ZenMat%20Trial%20Question"
              secondaryCtaLabel="See Schedule"
              secondaryCtaHref="/schedule"
            />
          </div>
        </section>
      </RevealOnScroll>
    </main>
  );
}
