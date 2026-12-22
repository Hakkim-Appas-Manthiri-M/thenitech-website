'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Cloud,
  Code2,
  Database,
  Layers,
  Smartphone,
} from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { cn } from '@/lib/utils';

interface TechCategory {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  items: { name: string; role: string }[];
}

const CATEGORIES: TechCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend Development',
    icon: Layers,
    summary:
      'Accessible, fast interfaces engineered with modern React architectures and type-safe styling.',
    items: [
      { name: 'Next.js', role: 'App Router & SSR' },
      { name: 'React', role: 'Component Architecture' },
      { name: 'TypeScript', role: 'Type-Safe Logic' },
      { name: 'JavaScript', role: 'Core Web Runtime' },
      { name: 'Tailwind CSS', role: 'Design System Tokens' },
      { name: 'Framer Motion', role: 'Interactive UI Motion' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    icon: Code2,
    summary:
      'Structured REST APIs, authentication layers, and modular server business logic.',
    items: [
      { name: 'Node.js', role: 'Server Runtime' },
      { name: 'Express.js', role: 'REST API Framework' },
      { name: 'TypeScript', role: 'Strict API Contracts' },
      { name: 'Python', role: 'Data & Automation Services' },
      { name: 'Zod', role: 'Runtime Schema Validation' },
      { name: 'JWT & Security', role: 'Protected Admin Auth' },
    ],
  },
  {
    id: 'database',
    label: 'Database Technologies',
    icon: Database,
    summary:
      'Reliable document and relational storage modeled for clean queries and data integrity.',
    items: [
      { name: 'MongoDB', role: 'Document Database' },
      { name: 'Mongoose ODM', role: 'Structured Schemas' },
      { name: 'PostgreSQL', role: 'Relational Integrity' },
      { name: 'Redis', role: 'Caching & Rate Limiting' },
    ],
  },
  {
    id: 'cloud',
    label: 'Cloud & Infrastructure',
    icon: Cloud,
    summary:
      'Containerized deployments, CI/CD automation, and resilient hosting environments.',
    items: [
      { name: 'AWS', role: 'Cloud Infrastructure' },
      { name: 'Docker', role: 'Container Parity' },
      { name: 'Vercel', role: 'Edge Frontend Hosting' },
      { name: 'Render', role: 'Managed Node Services' },
      { name: 'GitHub Actions', role: 'CI/CD Automation' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    icon: Bot,
    summary:
      'Practical LLM integrations, workflow routing, and automated operational pipelines.',
    items: [
      { name: 'Python', role: 'AI Service Orchestration' },
      { name: 'LLM APIs', role: 'Intelligent Assistants' },
      { name: 'Process Automation', role: 'Webhook Workflows' },
      { name: 'Prompt Guardrails', role: 'Safe Human-in-Loop' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    icon: Smartphone,
    summary:
      'Responsive Android and iOS experiences backed by unified API infrastructure.',
    items: [
      { name: 'React Native', role: 'Cross-Platform Apps' },
      { name: 'iOS & Android', role: 'Platform Experiences' },
      { name: 'REST Sync', role: 'Offline-Aware APIs' },
      { name: 'Push Workflows', role: 'User Notifications' },
    ],
  },
];

export const TechEcosystemSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('frontend');
  const activeCategory =
    CATEGORIES.find((c) => c.id === selectedId) || CATEGORIES[0];

  return (
    <section className="relative overflow-hidden bg-[#F3F7FC] py-24">
      <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
              Technology Ecosystem
            </span>
          </Reveal>
          <StaggeredHeading
            text="Where Technology Meets Possibility."
            highlightWords={['Technology', 'Possibility']}
            as="h2"
            className="mt-4 font-display text-3xl font-bold text-[#14243B] sm:text-4xl"
          />
          <Reveal delay={0.1}>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              Explore the modern frameworks, databases, cloud platforms, and automation
              tools we combine to engineer dependable digital products.
            </p>
          </Reveal>
        </div>

        {/* Category Selector Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2.5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = cat.id === selectedId;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedId(cat.id)}
                className={cn(
                  'relative inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all',
                  active
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)]'
                    : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB]/40 hover:text-[#14243B]'
                )}
              >
                <Icon className={cn('h-4 w-4', active ? 'text-white' : 'text-[#2563EB]')} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Connected Constellation Panel */}
        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-10 lg:grid-cols-12">
          {/* Left Category Context */}
          <div className="lg:col-span-5">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2563EB]">
              Active Ecosystem Layer
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#14243B]">
              {activeCategory.label}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {activeCategory.summary}
            </p>

            {/* Quick All-Stack Badges */}
            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#64748B]">
                Core Technologies Across Stacks
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'Next.js',
                  'React',
                  'TypeScript',
                  'Node.js',
                  'Express.js',
                  'MongoDB',
                  'PostgreSQL',
                  'Tailwind CSS',
                  'Python',
                  'AWS',
                  'Docker',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Connected Orbital Network */}
          <div className="relative lg:col-span-7">
            <div className="relative grid gap-4 sm:grid-cols-2">
              {activeCategory.items.map((item, idx) => (
                <motion.div
                  key={`${activeCategory.id}-${item.name}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group relative flex items-center justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#2563EB]/45 hover:bg-[#EFF6FF]/60"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-white font-mono text-xs font-bold text-[#2563EB] shadow-sm">
                      {item.name.slice(0, 2).toUpperCase()}
                    </span>
                    <div>
                      <p className="font-display text-sm font-bold text-[#14243B]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#475569]">{item.role}</p>
                    </div>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-[#0891B2]/70 transition-transform group-hover:scale-125 group-hover:bg-[#2563EB]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
