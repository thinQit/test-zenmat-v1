"use client";

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

interface TeamMember {
  name: string;
  title: string;
  imageUrl?: string;
  bio?: string;
}

interface TeamGridProps {
  headline: string;
  subheadline?: string;
  members: TeamMember[];
}

export default function TeamGrid({
  headline = 'MEET YOUR COACHING CREW',
  subheadline = 'Certified trainers focused on strength, performance, and sustainable transformation.',
  members = [],
}: Partial<TeamGridProps>) {
  return (
    <section className="py-16 md:py-16 bg-background">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight uppercase text-foreground">{headline}</h2>
          {subheadline && <p className="mt-4 text-base md:text-lg text-muted-foreground">{subheadline}</p>}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 animate-fade-in-up">
          {members.map(function (member, i) {
            return (
              <Card key={i} className="rounded-xl border bg-card text-card-foreground shadow-sm card-hover overflow-hidden">
                <CardContent className="p-6 text-center">
                  {member.imageUrl && (
                    <div className="mx-auto mb-4 h-28 w-28 overflow-hidden rounded-full border-2 border-primary/40">
                      <Image
                        src={member.imageUrl}
                        alt={member.name}
                        width={200}
                        height={200}
                        unoptimized
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  )}
                  <h3 className="text-lg font-bold uppercase tracking-wide text-foreground">{member.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-wide text-primary">{member.title}</p>
                  {member.bio && <p className="mt-2 text-sm text-muted-foreground">{member.bio}</p>}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
