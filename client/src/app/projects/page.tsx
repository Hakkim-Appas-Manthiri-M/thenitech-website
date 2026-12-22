import type { Metadata } from 'next';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { ProjectsGalleryClient } from '@/components/projects/ProjectsGalleryClient';
import { publicApi } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Projects & Sample Demos',
  description:
    'Explore TheniTech software, web platform, AI automation, and cloud architecture showcases and sample demonstrations.',
  alternates: { canonical: '/projects' },
};

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const [projects, siteContent] = await Promise.all([
    publicApi.getProjects(false),
    publicApi.getSiteContent(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-16">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
            Projects &amp; Portfolio
          </span>
          <StaggeredHeading
            text="Turning Ideas Into Digital Experiences."
            highlightWords={['Digital', 'Experiences']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold text-[#14243B] sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Below are clearly labeled sample demonstration projects showing our UI/UX,
            software, AI, and cloud architecture patterns. Verified client projects can
            be published anytime from the Admin Dashboard.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F7FC] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsGalleryClient projects={projects} />
        </div>
      </section>

      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
