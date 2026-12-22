'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Compass, Shield, TrendingUp } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import type { SiteContentData } from '@/types';

const PILLARS = [
  {
    title: 'Innovation',
    description:
      'Adopting modern frameworks, practical AI, and clean architectures that keep your business adaptable.',
    icon: Compass,
  },
  {
    title: 'Reliability',
    description:
      'Building well-tested, maintainable systems with clear documentation and dependable post-launch care.',
    icon: Shield,
  },
  {
    title: 'Growth',
    description:
      'Aligning every technical decision with measurable operational efficiency and long-term scalability.',
    icon: TrendingUp,
  },
];

export const AboutSection: React.FC<{ siteContent: SiteContentData }> = ({
  siteContent,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#F3F7FC] py-24 text-[#14243B]">
      <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-70" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Visual Editorial Split */}
        <Reveal className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/about-workspace.jpg"
                alt="TheniTech software engineering and consultancy workspace"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14243B]/45 via-transparent to-transparent" />
            </div>

            {/* Light Frosted Caption Card */}
            <div className="glass-panel-light mt-2 flex items-center justify-between rounded-2xl px-4 py-3 text-[#14243B]">
              <div>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                  TheniTech Engineering Studio
                </p>
                <p className="text-sm font-bold">
                  Strategy, Design &amp; Full-Stack Delivery
                </p>
              </div>
              <span className="rounded-lg border border-[#2563EB]/20 bg-[#EFF6FF] px-2.5 py-1 text-xs font-mono font-semibold text-[#2563EB]">
                IT &amp; Consulting
              </span>
            </div>
          </div>
        </Reveal>

        {/* Copy & Three Pillars */}
        <div className="lg:col-span-6">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
              About TheniTech
            </span>
          </Reveal>

          <StaggeredHeading
            text={siteContent.aboutHeading}
            highlightWords={['Purpose', 'Limits']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold leading-tight text-[#14243B] sm:text-4xl"
          />

          <Reveal delay={0.1}>
            <p className="mt-5 text-base leading-relaxed text-[#475569] sm:text-lg">
              {siteContent.aboutDescription}
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar, index) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.title} delay={0.15 + index * 0.06}>
                  <div className="h-full rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3 font-display text-base font-bold text-[#14243B]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {pillar.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.3}>
            <div className="mt-9">
              <MagneticButton>
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#14243B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2563EB]"
                >
                  <span>Learn More About Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
