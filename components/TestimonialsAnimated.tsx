'use client';

import { AnimatedTestimonials } from '@/components/ui/animated-testimonials';

interface TestimonialItem {
  quote: string;
  name: string;
  designation: string;
  src: string;
}

interface TestimonialsAnimatedProps {
  headline: string;
  subheadline?: string;
  testimonials: TestimonialItem[];
  autoplay?: boolean;
}

export default function TestimonialsAnimated({
  headline = 'REAL MEMBERS. REAL RESULTS.',
  subheadline = 'See how our training system transforms strength, energy, and confidence.',
  testimonials = [],
  autoplay = true,
}: Partial<TestimonialsAnimatedProps>) {
  return (
    <section className="py-16 md:py-16 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto mb-6 max-w-2xl text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase text-foreground">{headline}</h2>
          {subheadline && <p className="mt-4 text-base md:text-lg text-muted-foreground">{subheadline}</p>}
        </div>
        <AnimatedTestimonials testimonials={testimonials as TestimonialItem[]} autoplay={autoplay} />
      </div>
    </section>
  );
}
