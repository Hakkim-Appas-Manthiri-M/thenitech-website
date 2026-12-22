'use client';

import React from 'react';
import {
  CheckCircle2,
  Cpu,
  Layers,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';

const VALUE_PROPOSITIONS = [
  {
    title: 'Business-focused solutions',
    desc: 'Every technical architecture is tied to operational clarity, customer trust, and tangible business needs.',
    icon: TrendingUp,
  },
  {
    title: 'Modern development practices',
    desc: 'TypeScript-first codebases, modular components, strict schema validation, and clean version control.',
    icon: Cpu,
  },
  {
    title: 'Scalable architecture',
    desc: 'Decoupled frontends, structured REST APIs, and cloud-ready data models designed to evolve smoothly.',
    icon: Layers,
  },
  {
    title: 'User-centered experiences',
    desc: 'Thoughtful interaction design, accessible contrast, and responsive layouts across desktop and mobile.',
    icon: CheckCircle2,
  },
  {
    title: 'Clear communication',
    desc: 'Transparent milestones, direct technical explanations, and honest scoping without unnecessary jargon.',
    icon: MessageSquare,
  },
  {
    title: 'Long-term technical support',
    desc: 'Structured maintenance, security updates, and continuous improvements well after initial deployment.',
    icon: ShieldCheck,
  },
];

export const WhyChooseSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#F3F7FC] py-24 text-[#14243B]">
      <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Value Proposition List */}
        <div className="lg:col-span-7">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              Why Choose TheniTech
            </span>
          </Reveal>
          <StaggeredHeading
            text="More Than Technology. A Better Way Forward."
            highlightWords={['Better', 'Way', 'Forward']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#14243B] sm:text-4xl"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {VALUE_PROPOSITIONS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-2xl border border-[#14243B]/10 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/35 hover:shadow-md">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-3.5 font-display text-base font-bold text-[#14243B]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Right Interactive Architectural Blueprint Card */}
        <Reveal delay={0.15} className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl border border-[#3B82F6]/25 bg-[#071426] p-7 text-[#F8FAFC] shadow-2xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#22D3EE]/18 blur-3xl"
            />
            <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
              Engineering Standard
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold">
              Built for Real-World Operations
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A9B9CE]">
              We combine consultative discovery with clean full-stack architecture so
              every release remains secure, fast, and maintainable for your team.
            </p>

            <div className="mt-7 space-y-3.5">
              {[
                {
                  layer: '01 / Experience Layer',
                  spec: 'Next.js App Router, Tailwind CSS, Accessibility',
                },
                {
                  layer: '02 / Service & API Layer',
                  spec: 'Express.js, TypeScript, Zod Validation, Rate Limits',
                },
                {
                  layer: '03 / Data & Cloud Layer',
                  spec: 'MongoDB Atlas, Environment Isolation, HTTPS/TLS',
                },
                {
                  layer: '04 / Support & Evolution',
                  spec: 'Documentation, Admin Controls & Ongoing Care',
                },
              ].map((row) => (
                <div
                  key={row.layer}
                  className="rounded-xl border border-[#A9B9CE]/15 bg-[#0B1D35]/90 p-3.5"
                >
                  <p className="text-[11px] font-mono uppercase tracking-wider text-[#22D3EE]">
                    {row.layer}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F8FAFC]">{row.spec}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
