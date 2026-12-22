'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Cpu, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { LoopingLetterHeading } from '@/components/motion/LoopingLetterHeading';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { useMediaMotionPreferences } from '@/hooks/useMediaMotionPreferences';
import type { SiteContentData } from '@/types';

const HeroThreeCanvas = dynamic(
  () =>
    import('@/components/motion/HeroThreeCanvas').then((mod) => ({
      default: mod.HeroThreeCanvas,
    })),
  {
    ssr: false,
    loading: () => <HeroVisualFallback />,
  }
);

function HeroVisualFallback() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center"
    >
      <div className="h-72 w-72 rounded-full border border-[#2563EB]/25 bg-gradient-to-br from-[#2563EB]/12 via-white/75 to-[#0891B2]/15 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.28)] animate-pulse-ring" />
      <div className="absolute h-48 w-48 rotate-45 rounded-3xl border border-[#0891B2]/30" />
    </div>
  );
}

interface HeroSectionProps {
  siteContent: SiteContentData;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ siteContent }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { prefersReducedMotion, isDesktopPointer } = useMediaMotionPreferences();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const panelsY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-[#EFF6FF] to-[#F3F7FC] pt-24 pb-20 lg:min-h-screen"
    >
      {/* Parallax Architectural Grid & Soft Atmospheric Light */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="bg-tech-grid absolute inset-0 opacity-85" />
        <div className="absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-[#3B82F6]/15 blur-[130px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[#06B6D4]/12 blur-[120px]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#F3F7FC] to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          {/* Status Element */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#2563EB]/20 bg-white/90 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#2563EB] shadow-sm backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0891B2] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#0891B2]" />
            </span>
            <span className="uppercase">{siteContent.heroBadge}</span>
          </motion.div>

          <LoopingLetterHeading
            text={siteContent.heroHeading}
            highlightWords={['Powerful', 'Digital', 'Solutions']}
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#14243B] sm:text-5xl lg:text-6xl"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg"
          >
            {siteContent.heroDescription}
          </motion.p>

          {/* Hero Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/get-started"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(37,99,235,0.5)] transition-all hover:brightness-110 sm:text-base"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-[#14243B] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] sm:text-base"
              >
                <span>Explore Our Services</span>
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Decorative Interface Labels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-slate-200 pt-6"
          >
            {[
              { label: 'Architecture', value: 'Full-Stack & Cloud' },
              { label: 'Engineering', value: 'Type-Safe & Modular' },
              { label: 'Delivery', value: 'Consultative & Agile' },
            ].map((meta) => (
              <div key={meta.label}>
                <p className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#2563EB]">
                  {meta.label}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#14243B] sm:text-sm">
                  {meta.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right 3D Core & Floating Glassmorphism HUD Panels */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: panelsY }}
          className="relative flex h-[390px] items-center justify-center sm:h-[470px] lg:col-span-5 lg:h-[530px]"
        >
          <div className="relative h-full w-full">
            {prefersReducedMotion || !isDesktopPointer ? (
              <HeroVisualFallback />
            ) : (
              <HeroThreeCanvas />
            )}
          </div>

          {/* Floating Glassmorphism Panel 1 */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="glass-panel absolute left-0 top-6 max-w-[235px] rounded-2xl p-3.5 sm:left-2 sm:top-10"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB]">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-mono font-semibold uppercase text-[#2563EB]">
                System Core
              </span>
            </div>
            <p className="mt-2.5 text-xs font-bold text-[#14243B]">
              Modular Software Stack
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#475569]">
              Next.js, TypeScript, Node.js &amp; Cloud APIs
            </p>
          </motion.div>

          {/* Floating Glassmorphism Panel 2 */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="glass-panel absolute bottom-8 right-0 max-w-[240px] rounded-2xl p-3.5 sm:bottom-12 sm:right-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#ECFEFF] text-[#0891B2]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-bold text-[#14243B]">
                  Security &amp; Scalability
                </p>
                <p className="text-[11px] text-[#475569]">
                  Validated inputs &amp; resilient cloud
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[10px] font-mono text-[#475569]">
              <Layers className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>API</span>
              <span className="h-px flex-1 bg-[#2563EB]/30" />
              <Cpu className="h-3.5 w-3.5 text-[#0891B2]" />
              <span>AI Ready</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#capabilities"
        aria-label="Scroll to capabilities"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#475569] transition-colors hover:text-[#2563EB]"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-[#2563EB]" />
        </motion.span>
      </a>
    </section>
  );
};
