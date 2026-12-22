'use client';

import React, { useRef } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ChevronDown, Cpu, Layers, ShieldCheck, Terminal } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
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
      <div className="h-72 w-72 rounded-full border border-[#22D3EE]/30 bg-gradient-to-br from-[#2563EB]/20 via-[#0B1D35]/60 to-[#22D3EE]/15 shadow-glow animate-pulse-ring" />
      <div className="absolute h-48 w-48 rotate-45 rounded-3xl border border-[#3B82F6]/35" />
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
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const panelsY = useTransform(scrollYProgress, [0, 1], ['0%', '-12%']);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-[#071426] pt-24 pb-20 lg:min-h-screen"
    >
      {/* Parallax Animated Grid & Atmospheric Light */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="bg-tech-grid absolute inset-0 opacity-75" />
        <div className="absolute -top-40 left-1/2 h-[540px] w-[900px] -translate-x-1/2 rounded-full bg-[#2563EB]/22 blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[420px] w-[520px] rounded-full bg-[#22D3EE]/12 blur-[130px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#071426] to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy Column */}
        <div className="lg:col-span-7">
          {/* Status Element */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#22D3EE]/30 bg-[#0B1D35]/85 px-4 py-1.5 text-xs font-medium tracking-wider text-[#22D3EE] backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22D3EE] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22D3EE]" />
            </span>
            <span className="uppercase">{siteContent.heroBadge}</span>
          </motion.div>

          <StaggeredHeading
            text={siteContent.heroHeading}
            highlightWords={['Powerful', 'Digital', 'Solutions']}
            as="h1"
            className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl"
          />

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#A9B9CE] sm:text-lg"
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
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-glow-blue transition-all hover:brightness-110 sm:text-base"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="/services"
                className="inline-flex items-center gap-2.5 rounded-xl border border-[#A9B9CE]/25 bg-[#0B1D35]/75 px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-[#22D3EE]/60 hover:bg-[#102743] sm:text-base"
              >
                <span>Explore Our Services</span>
              </Link>
            </MagneticButton>
          </motion.div>

          {/* Subtle Decorative Interface Labels */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-4 border-t border-[#A9B9CE]/15 pt-6"
          >
            {[
              { label: 'Architecture', value: 'Full-Stack & Cloud' },
              { label: 'Engineering', value: 'Type-Safe & Modular' },
              { label: 'Delivery', value: 'Consultative & Agile' },
            ].map((meta) => (
              <div key={meta.label}>
                <p className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE]">
                  {meta.label}
                </p>
                <p className="mt-1 text-xs font-medium text-[#F8FAFC] sm:text-sm">
                  {meta.value}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right 3D Core & Floating Glassmorphism HUD Panels */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: panelsY }}
          className="relative flex h-[400px] items-center justify-center sm:h-[480px] lg:col-span-5 lg:h-[540px]"
        >
          {/* 3D Interactive Network Core (renders WebGL on desktop, graceful fallback on reduced-motion/mobile) */}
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
            className="glass-panel absolute left-0 top-6 max-w-[230px] rounded-2xl p-3.5 shadow-card-dark sm:left-2 sm:top-10"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB]/25 text-[#22D3EE]">
                <Terminal className="h-4 w-4" />
              </span>
              <span className="rounded-full bg-[#22D3EE]/15 px-2 py-0.5 text-[10px] font-mono uppercase text-[#22D3EE]">
                System Core
              </span>
            </div>
            <p className="mt-2.5 text-xs font-semibold text-[#F8FAFC]">
              Modular Software Stack
            </p>
            <p className="mt-1 text-[11px] leading-snug text-[#A9B9CE]">
              Next.js, TypeScript, Node.js &amp; Cloud APIs
            </p>
          </motion.div>

          {/* Floating Glassmorphism Panel 2 */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="glass-panel absolute bottom-8 right-0 max-w-[240px] rounded-2xl p-3.5 shadow-card-dark sm:bottom-12 sm:right-2"
          >
            <div className="flex items-center gap-2.5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#22D3EE]/15 text-[#22D3EE]">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#F8FAFC]">
                  Security &amp; Scalability
                </p>
                <p className="text-[11px] text-[#A9B9CE]">
                  Validated inputs &amp; resilient cloud
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2 text-[10px] font-mono text-[#A9B9CE]">
              <Layers className="h-3.5 w-3.5 text-[#3B82F6]" />
              <span>API</span>
              <span className="h-px flex-1 bg-[#3B82F6]/40" />
              <Cpu className="h-3.5 w-3.5 text-[#22D3EE]" />
              <span>AI Ready</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <a
        href="#capabilities"
        aria-label="Scroll to capabilities"
        className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] text-[#A9B9CE] transition-colors hover:text-[#22D3EE]"
      >
        <span>Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4 text-[#22D3EE]" />
        </motion.span>
      </a>
    </section>
  );
};
