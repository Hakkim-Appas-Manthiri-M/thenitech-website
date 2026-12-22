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
      <section className="relative overflow-hidden bg-[#071426] pt-32 pb-16">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#A9B9CE] transition-colors hover:text-[#22D3EE]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Projects</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#22D3EE]/35 bg-[#102743] px-3.5 py-1 text-xs font-medium text-[#22D3EE]">
              {project.category}
            </span>
            {project.isSample && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/35 bg-[#0B1D35] px-3 py-1 text-xs font-mono text-[#A9B9CE]">
                <Info className="h-3.5 w-3.5 text-[#22D3EE]" />
                Sample Architectural Demonstration
              </span>
            )}
          </div>

          <h1 className="mt-4 max-w-4xl font-display text-4xl font-extrabold text-[#F8FAFC] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#A9B9CE]">
            {project.description}
          </p>

          <div className="relative mt-10 aspect-[16/8] overflow-hidden rounded-3xl border border-[#A9B9CE]/20 bg-[#0B1D35] shadow-2xl">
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

      <section className="bg-[#0B1D35] py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                Overview
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#A9B9CE]">
                {project.description}
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7">
                <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                  Problem / Challenge
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#A9B9CE]">
                  {project.challenge}
                </p>
              </div>
              <div className="rounded-3xl border border-[#22D3EE]/25 bg-[#102743]/70 p-7">
                <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                  Solution Architecture
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F8FAFC]/90">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7 sm:p-9">
              <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                Key Features
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {project.features.map((feat) => (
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

            {/* Verified Results Section — Only displayed when verified results exist */}
            {project.results && project.results.length > 0 && (
              <div className="rounded-3xl border border-emerald-400/25 bg-emerald-500/5 p-7 sm:p-9">
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  Verified Outcomes
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-emerald-200">
                  {project.results.map((res) => (
                    <li key={res} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Gallery */}
            {project.gallery && project.gallery.length > 0 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  Visual Gallery
                </h2>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  {project.gallery.map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-[#A9B9CE]/15 bg-[#071426]"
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
            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7">
              <h2 className="font-display text-lg font-bold text-[#F8FAFC]">
                Technologies Used
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#3B82F6]/30 bg-[#102743] px-3 py-1.5 text-xs font-medium text-[#22D3EE]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-[#22D3EE]/30 bg-[#102743]/75 p-7">
              <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                Planning a Similar Solution?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#A9B9CE]">
                Share your requirements and our team will design an architecture
                tailored to your business workflows.
              </p>
              <Link
                href={`/get-started?service=${encodeURIComponent(project.category)}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#F8FAFC]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
              Related Projects
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#A9B9CE]/15 bg-[#071426]/85 transition-colors hover:border-[#22D3EE]/50"
                >
                  <div className="relative aspect-[16/9] bg-[#0B1D35]">
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-[#22D3EE]">{item.category}</span>
                    <h3 className="mt-1 font-display text-base font-bold text-[#F8FAFC] group-hover:text-[#22D3EE]">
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
