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
      <section className="relative overflow-hidden bg-[#071426] pt-32 pb-16">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#0B1D35] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Projects &amp; Portfolio
          </span>
          <StaggeredHeading
            text="Turning Ideas Into Digital Experiences."
            highlightWords={['Digital', 'Experiences']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold text-[#F8FAFC] sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#A9B9CE] sm:text-lg">
            Below are clearly labeled sample demonstration projects showing our UI/UX,
            software, AI, and cloud architecture patterns. Verified client projects can
            be published anytime from the Admin Dashboard.
          </p>
        </div>
      </section>

      <section className="bg-[#0B1D35] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ProjectsGalleryClient projects={projects} />
        </div>
      </section>

      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
