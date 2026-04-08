'use client';

import { SparklesCore } from '@/components/ui/backgrounds/sparkles';
import { Button } from '@/components/ui/button';

interface CTASparklesProps {
  headline: string;
  description?: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  sparkleColor?: string;
}

export default function CTASparkles({
  headline = 'CLAIM YOUR 7-DAY FREE TRIAL',
  description = 'Join now and get full access to classes, strength zones, and coach-led onboarding.',
  ctaLabel = 'Activate Trial',
  ctaHref = '#',
  secondaryCtaLabel = 'Talk to a Coach',
  secondaryCtaHref = '#',
  sparkleColor = '#FF2E00',
}: Partial<CTASparklesProps>) {
  return (
    <section className="relative py-16 md:py-16 bg-muted/50 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="relative rounded-xl border border-border bg-background min-h-[24rem] flex flex-col items-center justify-center overflow-hidden animate-fade-in-up">
          <div className="absolute inset-0 z-0 overflow-hidden">
            <SparklesCore
              id="cta-sparkles"
              background="transparent"
              minSize={0.6}
              maxSize={1.4}
              speed={1}
              particleDensity={90}
              particleColor={sparkleColor}
            />
          </div>

          <div className="relative z-10 px-6 text-center">
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight text-foreground">{headline}</h2>
            {description && <p className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-muted-foreground">{description}</p>}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="transition-all duration-200 hover:scale-105 uppercase tracking-wide" asChild>
                <a href={ctaHref}>{ctaLabel}</a>
              </Button>
              {secondaryCtaLabel && secondaryCtaHref && (
                <Button
                  variant="outline"
                  size="lg"
                  className="border-primary text-foreground transition-all duration-200 hover:scale-105 uppercase tracking-wide"
                  asChild
                >
                  <a href={secondaryCtaHref}>{secondaryCtaLabel}</a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
