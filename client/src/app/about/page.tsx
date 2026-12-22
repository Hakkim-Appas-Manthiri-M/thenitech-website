import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Compass, Shield, TrendingUp } from 'lucide-react';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { publicApi } from '@/lib/api';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about TheniTech — an IT services and consultancy partner engineering digital possibilities through software, cloud, AI, and design.',
  alternates: { canonical: '/about' },
};

export const dynamic = 'force-dynamic';

export default async function AboutPage() {
  const siteContent = await publicApi.getSiteContent();

  return (
    <>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-20">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
            About TheniTech
          </span>
          <StaggeredHeading
            text={siteContent.aboutHeading}
            highlightWords={['Purpose', 'Limits']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight text-[#14243B] sm:text-5xl"
          />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {siteContent.aboutDescription}
          </p>
        </div>
      </section>

      {/* Editorial Story & Workspace Visual */}
      <section className="bg-white py-20 text-[#14243B]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-[#F3F7FC] shadow-xl">
              <Image
                src="/images/about-workspace.jpg"
                alt="TheniTech engineering studio environment"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <h2 className="font-display text-3xl font-bold text-[#14243B]">
              Engineering Digital Possibilities. Building Tomorrow.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Organizations rarely fail from a lack of tools—they stall when software
              and infrastructure become fragmented, rigid, or hard to maintain. At
              TheniTech, we approach every engagement as both engineers and strategic
              consultants.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Whether building a customer-facing web platform, designing an internal
              operations system, integrating AI automation, or advising on cloud
              architecture, our focus stays grounded in clarity, security, and
              long-term maintainability.
            </p>

            <ul className="mt-6 space-y-3 text-sm font-medium text-[#14243B]">
              {[
                'Consultative discovery before architecture decisions',
                'Clean, modular TypeScript and modern cloud stacks',
                'Transparent project milestones and direct communication',
                'Dependable post-launch maintenance and technical support',
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2563EB]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Three Value Pillars */}
      <section className="bg-[#F3F7FC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#14243B]">
              Our Core Pillars
            </h2>
            <p className="mt-3 text-sm text-[#475569] sm:text-base">
              Three guiding principles behind every architecture, interface, and line of
              code we deliver.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                title: 'Innovation',
                desc: 'Applying modern web, cloud, and AI capabilities thoughtfully where they create practical business advantage.',
                icon: Compass,
              },
              {
                title: 'Reliability',
                desc: 'Prioritizing security, clean error handling, predictable performance, and clear documentation.',
                icon: Shield,
              },
              {
                title: 'Growth',
                desc: 'Designing scalable foundations that adapt seamlessly as your team, users, and workflows expand.',
                icon: TrendingUp,
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF] text-[#2563EB]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#14243B]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-3 text-sm font-semibold text-white shadow-sm"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-[#14243B] shadow-sm hover:border-[#2563EB]/40"
            >
              <span>View Sample Demos</span>
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
