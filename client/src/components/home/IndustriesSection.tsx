'use client';

import React from 'react';
import {
  Briefcase,
  Building2,
  Factory,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShoppingBag,
} from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { TiltGlowCard } from '@/components/motion/TiltGlowCard';

const INDUSTRIES = [
  {
    name: 'Startups',
    desc: 'MVP product engineering, technical architecture, and scalable foundations ready for rapid iteration.',
    icon: Rocket,
  },
  {
    name: 'Small and Medium Businesses',
    desc: 'Custom websites, internal workflow tools, and digital systems that reduce manual overhead.',
    icon: Building2,
  },
  {
    name: 'Education',
    desc: 'Learning portals, institutional websites, student management platforms, and accessible digital tools.',
    icon: GraduationCap,
  },
  {
    name: 'Healthcare',
    desc: 'Patient-friendly portals, appointment scheduling workflows, and security-conscious data interfaces.',
    icon: HeartPulse,
  },
  {
    name: 'Retail & E-commerce',
    desc: 'High-speed digital storefronts, catalog search, order workflows, and inventory integrations.',
    icon: ShoppingBag,
  },
  {
    name: 'Manufacturing',
    desc: 'Operations tracking dashboards, supplier portals, and production workflow automation.',
    icon: Factory,
  },
  {
    name: 'Professional Services',
    desc: 'Authority corporate websites, client intake portals, and custom consultancy productivity software.',
    icon: Briefcase,
  },
];

export const IndustriesSection: React.FC = () => {
  return (
    <section className="relative bg-[#F3F7FC] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
              Industries We Serve
            </span>
          </Reveal>
          <StaggeredHeading
            text="Tailored Digital Solutions Across Growing Sectors."
            highlightWords={['Tailored', 'Digital', 'Solutions']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#14243B] sm:text-4xl"
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.name} delay={Math.min(idx * 0.05, 0.3)}>
                <TiltGlowCard className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#2563EB]/45 hover:shadow-md">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#14243B]">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {industry.desc}
                    </p>
                  </div>
                </TiltGlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
