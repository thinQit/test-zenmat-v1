export interface NavItem {
  label: string;
  href: string;
}

export interface CtaLink {
  label: string;
  href: string;
}

export interface SectionHeaderProps {
  headline: string;
  subheadline?: string;
  primaryCta?: CtaLink;
  secondaryCta?: CtaLink;
}

export interface Trainer {
  name: string;
  role: string;
  specialties: string[];
  bio: string;
  certifications: string[];
  signatureClass: string;
}

export interface Testimonial {
  name: string;
  since: string;
  rating: number;
  quote: string;
  classType: string;
}

export interface PricingTier {
  name: string;
  price: string;
  billing: string;
  bestFor: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
}

export interface ScheduleClass {
  time: string;
  duration: string;
  name: string;
  level: string;
  focus: string[];
  coach: string;
  spotsLeft: number;
}
