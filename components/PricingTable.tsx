'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';

interface PricingTier {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

interface PricingTableProps {
  headline: string;
  subheadline?: string;
  tiers: PricingTier[];
}

export default function PricingTable({
  headline = 'MEMBERSHIP TIERS BUILT FOR EVERY GOAL',
  subheadline = 'Train your way with flexible options, elite coaching access, and premium recovery perks.',
  tiers = [],
}: Partial<PricingTableProps>) {
  return (
    <section className="py-16 md:py-16 bg-muted/50">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase text-foreground">{headline}</h2>
          {subheadline && <p className="mt-4 text-base md:text-lg text-muted-foreground">{subheadline}</p>}
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3 animate-fade-in-up">
          {tiers.map(function (tier, i) {
            return (
              <Card
                key={i}
                className={`relative flex flex-col rounded-xl border bg-card text-card-foreground shadow-sm card-hover ${
                  tier.highlighted ? 'border-primary ring-2 ring-primary md:-translate-y-2' : 'border-border'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                    Most Popular
                  </div>
                )}

                <CardHeader className="text-center">
                  <CardTitle className="text-2xl font-black uppercase tracking-tight text-foreground">{tier.name}</CardTitle>
                  <CardDescription className="text-muted-foreground">{tier.description}</CardDescription>
                  <div className="mt-2">
                    <span className="text-4xl font-black tracking-tight text-foreground">{tier.price}</span>
                    {tier.period && <span className="ml-1 text-sm text-muted-foreground">/{tier.period}</span>}
                  </div>
                </CardHeader>

                <CardContent className="flex-1">
                  <ul className="space-y-3">
                    {tier.features.map(function (feature, j) {
                      return (
                        <li key={j} className="flex items-start gap-2 text-sm text-foreground">
                          <span className="mt-0.5 text-primary">✓</span>
                          <span className="text-foreground">{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full transition-all duration-200 hover:scale-105 uppercase tracking-wide"
                    variant={tier.highlighted ? 'default' : 'outline'}
                    asChild
                  >
                    <a href={tier.ctaHref}>{tier.ctaLabel}</a>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
