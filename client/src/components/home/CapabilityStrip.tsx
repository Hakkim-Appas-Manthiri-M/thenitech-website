'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

const CAPABILITIES = [
  'Software Development',
  'Web Applications',
  'Mobile Solutions',
  'AI Integration',
  'Cloud Technology',
  'IT Consultancy',
  'Digital Transformation',
];

export const CapabilityStrip: React.FC = () => {
  const repeated = [...CAPABILITIES, ...CAPABILITIES];

  return (
    <section
      id="capabilities"
      aria-label="Core capabilities"
      className="relative overflow-hidden border-y border-[#A9B9CE]/15 bg-[#0B1D35] py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#0B1D35] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#0B1D35] to-transparent" />

      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-10 whitespace-nowrap">
            <span className="font-display text-sm font-semibold uppercase tracking-[0.16em] text-[#F8FAFC]/90 sm:text-base">
              {item}
            </span>
            <Sparkles className="h-4 w-4 text-[#22D3EE]" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
};
