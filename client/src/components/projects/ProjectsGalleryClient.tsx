'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '@/types';

export const ProjectsGalleryClient: React.FC<{ projects: ProjectItem[] }> = ({
  projects,
}) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`rounded-xl border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeCategory === cat
                ? 'border-[#22D3EE] bg-[#102743] text-[#F8FAFC]'
                : 'border-[#A9B9CE]/20 bg-[#071426] text-[#A9B9CE] hover:border-[#3B82F6]/50 hover:text-[#F8FAFC]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-[#A9B9CE]/15 bg-[#071426] p-12 text-center text-[#A9B9CE]">
          No projects published in this category yet.
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 shadow-card-dark transition-colors hover:border-[#22D3EE]/50"
            >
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#071426]/80 via-transparent to-transparent" />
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
                  <h2 className="font-display text-xl font-bold text-[#F8FAFC] group-hover:text-[#22D3EE]">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A9B9CE]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#3B82F6]/25 bg-[#0B1D35] px-2.5 py-1 text-xs text-[#A9B9CE]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-[#A9B9CE]/10 pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE]"
                    >
                      <span>View Project Architecture</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
