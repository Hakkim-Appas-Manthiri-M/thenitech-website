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
      <section className="relative overflow-hidden bg-[#071426] pt-32 pb-20">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A9B9CE] transition-colors hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#22D3EE]/35 bg-[#102743] text-[#22D3EE]">
                  <ServiceIcon name={service.icon} className="h-6 w-6" />
                </span>
                <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
                  TheniTech Service
                </span>
              </div>

              <h1 className="mt-4 font-display text-4xl font-extrabold text-[#F8FAFC] sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-[#A9B9CE]">
                {service.tagline || service.description}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                href={`/get-started?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-7 py-3.5 text-sm font-semibold text-[#F8FAFC] shadow-glow-blue transition-all hover:brightness-110"
              >
                <span>Start This Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0B1D35] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-7">
            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                Service Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#A9B9CE]">
                {service.overview || service.description}
              </p>
            </div>

            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                Capabilities &amp; Scope
              </h2>
              <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
                {service.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 rounded-xl border border-[#A9B9CE]/10 bg-[#0B1D35] p-3.5 text-sm text-[#F8FAFC]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {service.deliverables && service.deliverables.length > 0 && (
              <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#102743]/65 p-7">
                <div className="flex items-center gap-2.5 text-[#22D3EE]">
                  <Layers className="h-5 w-5" />
                  <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                    Typical Deliverables
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {service.deliverables.map((del) => (
                    <li
                      key={del}
                      className="rounded-xl border border-[#A9B9CE]/10 bg-[#071426]/80 px-4 py-3 text-sm text-[#A9B9CE]"
                    >
                      {del}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7">
              <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                Core Technologies
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#3B82F6]/30 bg-[#102743] px-3 py-1.5 text-xs font-medium text-[#22D3EE]"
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
          <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
            Related Services
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {otherServices.map((item) => (
              <Link
                key={item.slug}
                href={`/services/${item.slug}`}
                className="group rounded-2xl border border-[#A9B9CE]/15 bg-[#071426]/80 p-6 transition-colors hover:border-[#22D3EE]/50"
              >
                <h3 className="font-display text-lg font-bold text-[#F8FAFC] group-hover:text-[#22D3EE]">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm text-[#A9B9CE]">
                  {item.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE]">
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
