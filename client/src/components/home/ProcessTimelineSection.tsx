'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { useMediaMotionPreferences } from '@/hooks/useMediaMotionPreferences';

const STAGES = [
  {
    number: '01',
    title: 'Discover',
    description:
      "Understand the client's goals, requirements, and operational challenges through focused technical consultation.",
    tag: 'Alignment & Scope',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Plan the solution, software architecture, data models, and intuitive user experience before writing production code.',
    tag: 'Architecture & UX',
  },
  {
    number: '03',
    title: 'Develop',
    description:
      'Build, integrate, test, and optimize the solution using modular TypeScript, clean APIs, and responsive interfaces.',
    tag: 'Engineering & QA',
  },
  {
    number: '04',
    title: 'Deploy & Support',
    description:
      'Launch the product smoothly into production and provide agreed maintenance, updates, and technical support.',
    tag: 'Release & Care',
  },
];

export const ProcessTimelineSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMediaMotionPreferences();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current || !progressBarRef.current) {
      return;
    }

    let ctx: gsap.Context | undefined;
    try {
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
              end: 'bottom 65%',
              scrub: 0.6,
            },
          }
        );
      }, containerRef);
    } catch {
      // Fallback: progress beam stays visible
    }

    return () => {
      try {
        ctx?.revert();
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Our Development Process
            </span>
          </Reveal>
          <StaggeredHeading
            text="A Structured Path From Idea to Reliable Launch."
            highlightWords={['Structured', 'Reliable', 'Launch']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#14243B] sm:text-4xl"
          />
        </div>

        <div ref={containerRef} className="relative mt-16">
          {/* Desktop Progress Beam */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-10 hidden h-0.5 bg-slate-200 lg:block"
          >
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#0891B2]"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage, idx) => (
              <Reveal key={stage.number} delay={idx * 0.08}>
                <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm transition-colors hover:border-[#2563EB]/45 hover:bg-white">
                  <div className="flex items-center justify-between">
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/25 bg-white font-mono text-base font-bold text-[#2563EB] shadow-sm">
                      {stage.number}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-mono font-medium text-[#475569]">
                      {stage.tag}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-[#14243B]">
                    {stage.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {stage.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
