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
    <section className="relative bg-[#071426] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#0B1D35] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Industries We Serve
            </span>
          </Reveal>
          <StaggeredHeading
            text="Tailored Digital Solutions Across Growing Sectors."
            highlightWords={['Tailored', 'Digital', 'Solutions']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl"
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <Reveal key={industry.name} delay={Math.min(idx * 0.05, 0.3)}>
                <TiltGlowCard className="h-full rounded-2xl border border-[#A9B9CE]/15 bg-[#102743]/65 p-6 transition-colors hover:border-[#22D3EE]/45">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#0B1D35] text-[#22D3EE]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#F8FAFC]">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A9B9CE]">
                    {industry.desc}
                  </p>
                </TiltGlowCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
