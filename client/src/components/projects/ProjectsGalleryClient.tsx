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
                ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm'
                : 'border-slate-200 bg-white text-[#475569] hover:border-[#2563EB]/40 hover:text-[#14243B]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-12 text-center text-[#475569]">
          No projects published in this category yet.
        </div>
      ) : (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:border-[#2563EB]/45 hover:shadow-xl"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative block aspect-[16/9] overflow-hidden bg-[#EFF5FC]"
              >
                <Image
                  src={project.thumbnail}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14243B]/40 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/40 bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#2563EB] backdrop-blur-md">
                    {project.category}
                  </span>
                  {project.isSample && (
                    <span className="rounded-full border border-white/40 bg-[#14243B]/80 px-2.5 py-1 text-[11px] font-mono text-white backdrop-blur-md">
                      Sample Demo
                    </span>
                  )}
                </div>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#14243B] group-hover:text-[#2563EB]">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#334155]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-slate-200 pt-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB]"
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
