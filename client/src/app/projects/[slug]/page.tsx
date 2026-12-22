import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { publicApi } from '@/lib/api';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { project } = await publicApi.getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ project, related }, siteContent] = await Promise.all([
    publicApi.getProjectBySlug(slug),
    publicApi.getSiteContent(),
  ]);

  if (!project) {
    notFound();
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-16">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold text-[#2563EB] shadow-sm">
              {project.category}
            </span>
            {project.isSample && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-mono text-[#475569]">
                <Info className="h-3.5 w-3.5 text-[#2563EB]" />
                Sample Architectural Demonstration
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold text-[#14243B] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#475569]">
            {project.description}
          </p>

          <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F3F7FC] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#14243B]">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#475569]">
                {project.description}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
                <h2 className="font-display text-xl font-bold text-[#14243B]">
                  Problem / Challenge
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-3xl border border-[#2563EB]/25 bg-[#EFF6FF] p-7 shadow-sm">
                <h2 className="font-display text-xl font-bold text-[#14243B]">
                  Solution Architecture
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#14243B]">
                Key Features
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((feat) => (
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

            {project.results && project.results.length > 0 && (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-7 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-emerald-950">
                  Verified Outcomes
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-emerald-900">
                  {project.results.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-[#14243B]">
                  Visual Gallery
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {project.gallery.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
                    >
                      <Image
                        src={imgUrl}
                        alt={`${project.title} gallery view ${idx + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#14243B]">
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#2563EB]/20 bg-white p-7 shadow-sm">
              <h3 className="font-display text-lg font-bold text-[#14243B]">
                Planning a Similar Solution?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                Share your requirements and our team will design an architecture
                tailored to your business workflows.
              </p>
              <Link
                href={`/get-started?service=${encodeURIComponent(project.category)}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-3 text-sm font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#14243B]">
              Related Projects
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors hover:border-[#2563EB]/50"
                >
                  <div className="relative aspect-[16/9] bg-[#EFF5FC]">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-[#2563EB]">{item.category}</span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#14243B] group-hover:text-[#2563EB]">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </section>

      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
