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
    <section className="relative overflow-hidden bg-[#071426] py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="bg-tech-grid absolute inset-0 opacity-60" />
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[820px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-[#2563EB]/25 via-[#3B82F6]/20 to-[#22D3EE]/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl px-6 py-14 text-center shadow-card-dark sm:px-12 sm:py-16">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#22D3EE]/35 bg-[#071426]/80 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
              Ready to Begin
            </span>
          </Reveal>

          <StaggeredHeading
            text={siteContent.ctaHeading}
            highlightWords={['Something', 'Extraordinary']}
            as="h2"
            className="mx-auto mt-5 max-w-3xl font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-5xl"
          />

          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A9B9CE] sm:text-lg">
              {siteContent.ctaDescription}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton>
                <Link
                  href="/get-started"
                  className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-glow-blue transition-all hover:brightness-110 sm:text-base"
                >
                  <span>Start Your Project</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#A9B9CE]/25 bg-[#0B1D35]/85 px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:bg-[#102743] sm:text-base"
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
