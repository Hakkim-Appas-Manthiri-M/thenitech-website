'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { TiltGlowCard } from '@/components/motion/TiltGlowCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import type { ServiceItem } from '@/types';

export const ServicesSection: React.FC<{ services: ServiceItem[] }> = ({
  services,
}) => {
  return (
    <section className="relative overflow-hidden bg-[#071426] py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#2563EB]/12 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#0B1D35] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                Our Services
              </span>
            </Reveal>
            <StaggeredHeading
              text="Technology Solutions Built Around Your Business."
              highlightWords={['Built', 'Around', 'Business']}
              as="h2"
              className="mt-4 font-display text-3xl font-bold leading-tight text-[#F8FAFC] sm:text-4xl"
            />
          </div>

          <Reveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-[#A9B9CE]/25 bg-[#0B1D35] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
            >
              <span>All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <Reveal key={service.slug} delay={Math.min(idx * 0.05, 0.3)}>
              <TiltGlowCard className="group flex h-full flex-col justify-between rounded-2xl border border-[#A9B9CE]/15 bg-[#102743]/75 p-6 shadow-card-dark transition-colors hover:border-[#22D3EE]/45">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#0B1D35] text-[#22D3EE] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#22D3EE]">
                      <ServiceIcon name={service.icon} className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-mono text-[#A9B9CE]/65">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#22D3EE]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A9B9CE]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-[#A9B9CE]/10 pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE] transition-all group-hover:gap-2.5"
                  >
                    <span>Explore Service</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </TiltGlowCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
