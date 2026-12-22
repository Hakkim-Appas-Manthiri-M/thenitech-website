'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Reveal } from '@/components/motion/Reveal';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import type { ProjectItem } from '@/types';

export const FeaturedProjectsSection: React.FC<{ projects: ProjectItem[] }> = ({
  projects,
}) => {
  const displayProjects = projects.slice(0, 4);

  return (
    <section className="relative bg-[#071426] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Reveal>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#22D3EE]/30 bg-[#0B1D35] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                <Sparkles className="h-3.5 w-3.5" />
                Featured Projects
              </span>
            </Reveal>
            <StaggeredHeading
              text="Turning Ideas Into Digital Experiences."
              highlightWords={['Ideas', 'Digital', 'Experiences']}
              as="h2"
              className="mt-4 font-display text-3xl font-bold text-[#F8FAFC] sm:text-4xl"
            />
            <Reveal delay={0.1}>
              <p className="mt-3 text-sm text-[#A9B9CE]">
                Explore sample architectural demos illustrating our engineering standards.
                Published client case studies can be added anytime via the Admin Dashboard.
              </p>
            </Reveal>
          </div>

          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-[#A9B9CE]/25 bg-[#0B1D35] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-colors hover:border-[#22D3EE]/60 hover:text-[#22D3EE]"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {displayProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#A9B9CE]/15 bg-[#102743]/60 shadow-card-dark transition-all duration-300 hover:border-[#22D3EE]/45">
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden bg-[#0B1D35]"
                >
                  <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/85 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[#22D3EE]/35 bg-[#071426]/85 px-3 py-1 text-[11px] font-medium text-[#22D3EE] backdrop-blur-md">
                      {project.category}
                    </span>
                    {project.isSample && (
                      <span className="rounded-full border border-[#A9B9CE]/25 bg-[#071426]/85 px-2.5 py-1 text-[11px] font-mono text-[#A9B9CE] backdrop-blur-md">
                        Sample Demo
                      </span>
                    )}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F8FAFC] transition-colors group-hover:text-[#22D3EE]">
                      <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A9B9CE]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 5).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#3B82F6]/25 bg-[#0B1D35] px-2.5 py-1 text-xs font-medium text-[#A9B9CE]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 border-t border-[#A9B9CE]/10 pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE] transition-all group-hover:gap-2.5"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
