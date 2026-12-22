import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers } from 'lucide-react';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { publicApi } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await publicApi.getServiceBySlug(slug);
  if (!service) {
    return { title: 'Service Not Found' };
  }
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices, siteContent] = await Promise.all([
    publicApi.getServiceBySlug(slug),
    publicApi.getServices(),
    publicApi.getSiteContent(),
  ]);

  if (!service) {
    notFound();
  }

  const otherServices = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-20">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#2563EB]/20 bg-white text-[#2563EB] shadow-sm">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2563EB]">
                  TheniTech Service
                </span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-extrabold text-[#14243B] sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[#475569]">
                {service.tagline || service.description}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href={`/get-started?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(37,99,235,0.45)] transition-all hover:brightness-110"
              >
                <span>Start This Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F7FC] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#14243B]">
                Service Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {service.overview || service.description}
              </p>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#14243B]">
                Capabilities &amp; Scope
              </h2>
              <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-sm font-medium text-[#14243B]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {service.deliverables && service.deliverables.length > 0 && (
              <div className="rounded-3xl border border-[#2563EB]/20 bg-white p-7 shadow-sm">
                <div className="flex items-center gap-2.5 text-[#2563EB]">
                  <Layers className="h-5 w-5" />
                  <h2 className="font-display text-lg font-bold text-[#14243B]">
                    Typical Deliverables
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#334155]"
                    >
                      {del}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#14243B]">
                Core Technologies
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Services */}
        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#14243B]">
            Related Services
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#2563EB]/50"
              >
                <h3 className="font-display text-lg font-bold text-[#14243B] group-hover:text-[#2563EB]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#475569]">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
