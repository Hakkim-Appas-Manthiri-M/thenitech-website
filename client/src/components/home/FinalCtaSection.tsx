'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import type { SiteContentData } from '@/types';

export const FinalCtaSection: React.FC<{ siteContent: SiteContentData }> = ({
  siteContent,
}) => {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#2563EB]/20 bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFEFF] px-6 py-14 text-center shadow-[0_24px_60px_-24px_rgba(37,99,235,0.22)] sm:px-12 sm:py-16">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-mono font-semibold uppercase tracking-widest text-[#2563EB] shadow-sm">
              Ready to Begin
            </span>
          </Reveal>

          <StaggeredHeading
            text={siteContent.ctaHeading}
            highlightWords={['Something', 'Extraordinary']}
            as="h2"
            className="mx-auto mt-5 max-w-3xl font-display text-3xl font-extrabold text-[#14243B] sm:text-5xl"
          />

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              {siteContent.ctaDescription}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton>
                <Link
                  href="/get-started"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(37,99,235,0.45)] transition-all hover:brightness-110 sm:text-base"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#14243B] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] sm:text-base"
                >
                  <span>Contact Our Team</span>
                </Link>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
