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

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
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

      gsap.from('.process-stage-card', {
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section className="relative overflow-hidden bg-[#0B1D35] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#071426] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
              Our Development Process
            </span>
          </Reveal>
          <StaggeredHeading
            text="A Structured Path From Idea to Reliable Launch."
            highlightWords={['Structured', 'Reliable', 'Launch']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl"
          />
        </div>

        <div ref={containerRef} className="relative mt-16">
          {/* Desktop Futuristic Progress Beam */}
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-10 hidden h-0.5 bg-[#A9B9CE]/15 lg:block"
          >
            <div
              ref={progressBarRef}
              className="h-full origin-left bg-gradient-to-r from-[#2563EB] via-[#3B82F6] to-[#22D3EE] shadow-glow"
            />
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => (
              <div
                key={stage.number}
                className="process-stage-card relative flex flex-col rounded-2xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-6 shadow-card-dark transition-colors hover:border-[#22D3EE]/45"
              >
                <div className="flex items-center justify-between">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-[#22D3EE]/50 bg-[#102743] font-mono text-base font-bold text-[#22D3EE] shadow-glow">
                    {stage.number}
                  </span>
                  <span className="rounded-full border border-[#3B82F6]/30 bg-[#102743]/70 px-2.5 py-1 text-[11px] font-mono text-[#A9B9CE]">
                    {stage.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-[#F8FAFC]">
                  {stage.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A9B9CE]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
