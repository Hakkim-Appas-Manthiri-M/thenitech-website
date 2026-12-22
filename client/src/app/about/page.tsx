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
      <section className="relative overflow-hidden bg-[#071426] pt-32 pb-20">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#0B1D35] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            About TheniTech
          </span>
          <StaggeredHeading
            text={siteContent.aboutHeading}
            highlightWords={['Purpose', 'Limits']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight text-[#F8FAFC] sm:text-5xl"
          />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#A9B9CE] sm:text-lg">
            {siteContent.aboutDescription}
          </p>
        </div>
      </section>

      {/* Editorial Story & Workspace Visual */}
      <section className="bg-[#F3F7FC] py-20 text-[#14243B]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <Reveal className="lg:col-span-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#14243B]/10 bg-[#071426] shadow-xl">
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
            <p className="mt-4 text-base leading-relaxed text-[#334155]">
              Organizations rarely fail from a lack of tools—they stall when software
              and infrastructure become fragmented, rigid, or hard to maintain. At
              TheniTech, we approach every engagement as both engineers and strategic
              consultants.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#334155]">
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
      <section className="bg-[#0B1D35] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold text-[#F8FAFC]">
              Our Core Pillars
            </h2>
            <p className="mt-3 text-sm text-[#A9B9CE] sm:text-base">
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
                  className="rounded-2xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#3B82F6]/30 bg-[#102743] text-[#22D3EE]">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A9B9CE]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-6 py-3 text-sm font-semibold text-[#F8FAFC]"
            >
              <span>Explore Our Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-[#A9B9CE]/25 bg-[#071426] px-6 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[#22D3EE]/50"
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
