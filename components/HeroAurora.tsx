'use client';

import dynamic from 'next/dynamic';
import { TextGenerateEffect } from '@/components/ui/text/text-generate-effect';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const AuroraBackground = dynamic(
  () => import('@/components/ui/backgrounds/aurora-background').then((mod) => mod.AuroraBackground),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10" />,
  }
);

interface HeroAuroraProps {
  badge?: string;
  headline: string;
  subheadline: string;
  primaryCta: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export default function HeroAurora({
  badge = 'UNLEASH YOUR PEAK',
  headline = 'TRAIN HARD. MOVE FAST. GET RESULTS.',
  subheadline = 'High-intensity classes, expert coaching, and a community that pushes you further every session.',
  primaryCta = { label: 'Start Free Trial', href: '#' },
  secondaryCta = { label: 'View Classes', href: '#' },
}: Partial<HeroAuroraProps>) {
  return (
    <AuroraBackground className="bg-background text-foreground" auroraColors={['#ef4444', '#f97316', '#fb7185', '#fbbf24', '#f59e42']}>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7, ease: 'easeInOut' }}
        className="relative z-10 flex flex-col items-center justify-center gap-5 px-4 py-16 md:py-16 text-center animate-fade-in-up"
      >
        {badge && (
          <span className="inline-block rounded-full border border-border bg-background px-4 py-1.5 text-xs md:text-sm font-semibold uppercase tracking-widest text-foreground">
            {badge}
          </span>
        )}

        <TextGenerateEffect
          words={headline}
          className="max-w-5xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight uppercase text-foreground"
          filter={false}
          duration={0.45}
        />

        <p className="max-w-2xl text-base md:text-lg text-muted-foreground">{subheadline}</p>

        <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
          <Button size="lg" className="transition-all duration-200 hover:scale-105 uppercase tracking-wide" asChild>
            <a href={primaryCta.href}>{primaryCta.label}</a>
          </Button>

          {secondaryCta && (
            <Button
              variant="outline"
              size="lg"
              className="border-primary text-foreground transition-all duration-200 hover:scale-105 uppercase tracking-wide"
              asChild
            >
              <a href={secondaryCta.href}>{secondaryCta.label}</a>
            </Button>
          )}
        </div>
      </motion.div>
    </AuroraBackground>
  );
}
