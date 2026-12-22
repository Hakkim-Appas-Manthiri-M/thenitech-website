'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import type { TestimonialItem } from '@/types';

export const TestimonialsSection: React.FC<{
  testimonials: TestimonialItem[];
}> = ({ testimonials }) => {
  const [index, setIndex] = useState(0);

  if (!testimonials || testimonials.length === 0) return null;

  const current = testimonials[index % testimonials.length];

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section className="relative overflow-hidden bg-[#0B1D35] py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#071426] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Client Perspectives
            </span>
          </Reveal>
          <StaggeredHeading
            text="Built on Clarity, Craft, and Trust."
            highlightWords={['Clarity', 'Craft', 'Trust']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl"
          />
        </div>

        <div className="relative mt-12 rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-8 shadow-card-dark sm:p-12">
          <div className="flex items-center justify-between gap-4">
            <Quote className="h-9 w-9 text-[#22D3EE]/65" aria-hidden="true" />
            {current.isSample && (
              <span className="rounded-full border border-[#3B82F6]/35 bg-[#102743] px-3 py-1 text-xs font-mono text-[#22D3EE]">
                Sample Placeholder — Editable in Admin
              </span>
            )}
          </div>

          <div className="mt-6 min-h-[130px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.clientName + index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
              >
                <p className="text-lg leading-relaxed text-[#F8FAFC] sm:text-xl">
                  &ldquo;{current.review}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-display text-base font-bold text-[#F8FAFC]">
                    {current.clientName}
                  </p>
                  <p className="text-sm text-[#A9B9CE]">
                    {current.designation} &middot; {current.company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {testimonials.length > 1 && (
            <div className="mt-8 flex items-center justify-between border-t border-[#A9B9CE]/15 pt-6">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`View testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? 'w-7 bg-[#22D3EE]' : 'w-2 bg-[#A9B9CE]/30'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A9B9CE]/20 bg-[#102743] text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A9B9CE]/20 bg-[#102743] text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
