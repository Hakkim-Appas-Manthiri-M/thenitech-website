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
    <section className="relative overflow-hidden bg-white py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[#3B82F6]/8 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
                Our Services
              </span>
            </Reveal>
            <StaggeredHeading
              text="Technology Solutions Built Around Your Business."
              highlightWords={['Built', 'Around', 'Business']}
              as="h2"
              className="mt-4 font-display text-3xl font-bold leading-tight text-[#14243B] sm:text-4xl"
            />
          </div>

          <Reveal>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-5 py-2.5 text-sm font-semibold text-[#14243B] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB]"
            >
              <span>All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, idx) => (
            <Reveal key={service.slug} delay={Math.min(idx * 0.05, 0.3)}>
              <TiltGlowCard className="group h-full rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-6 shadow-[0_10px_28px_-14px_rgba(20,36,59,0.1)] transition-all hover:border-[#2563EB]/45 hover:bg-white hover:shadow-lg">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-white text-[#2563EB] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:border-[#2563EB]/50">
                      <ServiceIcon name={service.icon} className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#64748B]">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#14243B] transition-colors group-hover:text-[#2563EB]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200 pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] transition-all group-hover:gap-2.5"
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
