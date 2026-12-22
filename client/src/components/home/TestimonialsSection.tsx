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

  if (!Array.isArray(testimonials) || testimonials.length === 0) return null;

  const current = testimonials[index % testimonials.length];

  const prev = () =>
    setIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setIndex((i) => (i + 1) % testimonials.length);

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Client Perspectives
            </span>
          </Reveal>
          <StaggeredHeading
            text="Built on Clarity, Craft, and Trust."
            highlightWords={['Clarity', 'Craft', 'Trust']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#14243B] sm:text-4xl"
          />
        </div>

        <div className="relative mt-12 rounded-3xl border border-slate-200 bg-[#F3F7FC] p-8 shadow-sm sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Quote className="h-9 w-9 text-[#2563EB]/50" aria-hidden="true" />
            {current.isSample && (
              <span className="rounded-full border border-[#2563EB]/25 bg-white px-3 py-1 text-xs font-mono font-medium text-[#2563EB]">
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
                <p className="text-lg leading-relaxed text-[#14243B] sm:text-xl">
                  &ldquo;{current.review}&rdquo;
                </p>
                <div className="mt-6">
                  <p className="font-display text-base font-bold text-[#14243B]">
                    {current.clientName}
                  </p>
                  <p className="text-sm text-[#475569]">
                    {current.designation} &middot; {current.company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {testimonials.length > 1 && (
            <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={`View testimonial ${i + 1}`}
                    onClick={() => setIndex(i)}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? 'w-7 bg-[#2563EB]' : 'w-2 bg-slate-300'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#14243B] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#14243B] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB]"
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
