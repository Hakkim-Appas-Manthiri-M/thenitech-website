'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import type { FaqItem } from '@/types';

export const FaqSection: React.FC<{ faqs: FaqItem[] }> = ({ faqs }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!Array.isArray(faqs) || faqs.length === 0) return null;

  return (
    <section className="relative bg-[#F3F7FC] py-24 text-[#14243B]">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
              Frequently Asked Questions
            </span>
          </Reveal>
          <StaggeredHeading
            text="Answers to Common Project & Technology Questions."
            highlightWords={['Common', 'Project', 'Questions']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#14243B] sm:text-4xl"
          />
        </div>

        <div className="mt-12 space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <Reveal key={faq.question} delay={Math.min(idx * 0.04, 0.25)}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8FAFC]"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#2563EB]">
                        {faq.category}
                      </span>
                      <span className="mt-1 block font-display text-base font-bold text-[#14243B] sm:text-lg">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#2563EB] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="overflow-hidden"
                      >
                        <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
