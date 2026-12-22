import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { ProcessTimelineSection } from '@/components/home/ProcessTimelineSection';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { TiltGlowCard } from '@/components/motion/TiltGlowCard';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { publicApi } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore TheniTech IT services: Website Design & Development, Software Development, Mobile Apps, UI/UX Design, AI & Automation, Cloud & DevOps, IT Consultancy, and Technical Support.',
  alternates: { canonical: '/services' },
};

export const dynamic = 'force-dynamic';

export default async function ServicesPage() {
  const [services, siteContent] = await Promise.all([
    publicApi.getServices(),
    publicApi.getSiteContent(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-20">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
            Services Overview
          </span>
          <StaggeredHeading
            text="Technology Solutions Built Around Your Business."
            highlightWords={['Technology', 'Solutions', 'Business']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight text-[#14243B] sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Every offering below can be scoped independently or combined into an
            end-to-end digital delivery engagement. Service visibility and details are
            managed dynamically through our backend platform.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F7FC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {services.map((service) => (
              <TiltGlowCard
                key={service.slug}
                className="h-full rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition-all hover:border-[#2563EB]/45 hover:shadow-lg"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-[#EFF6FF] text-[#2563EB]">
                      <ServiceIcon name={service.icon} className="h-6 w-6" />
                    </span>
                    <div className="flex flex-wrap justify-end gap-1.5">
                      {service.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-medium text-[#475569]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold text-[#14243B]">
                    {service.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2">
                    {service.features.slice(0, 4).map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2 text-sm text-[#14243B]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-5">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline"
                  >
                    <span>Explore Service Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/get-started?service=${encodeURIComponent(service.title)}`}
                    className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#14243B] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    Request Scope
                  </Link>
                </div>
              </TiltGlowCard>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimelineSection />
      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
