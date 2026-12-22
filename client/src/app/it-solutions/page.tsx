import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Cpu, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { TechEcosystemSection } from '@/components/home/TechEcosystemSection';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { publicApi } from '@/lib/api';

export const metadata: Metadata = {
  title: 'IT Solutions',
  description:
    'Integrated IT solutions by TheniTech: Digital Transformation Architecture, Enterprise Software & SaaS, AI & Process Automation, and Cloud Security & Reliability.',
  alternates: { canonical: '/it-solutions' },
};

export const dynamic = 'force-dynamic';

const SOLUTION_PILLARS = [
  {
    id: 'digital-transformation',
    badge: '01 / Modernization',
    title: 'Digital Transformation Architecture',
    summary:
      'Replace fragmented spreadsheets and aging legacy workflows with cohesive, browser-accessible platforms built for operational visibility.',
    points: [
      'Legacy workflow mapping and phased migration plans',
      'Unified web portals connecting teams and departments',
      'Structured data schemas with clear auditability',
      'Role-based dashboards for management and staff',
    ],
    icon: Sparkles,
  },
  {
    id: 'enterprise-software',
    badge: '02 / Custom Platforms',
    title: 'Enterprise Software & SaaS Engineering',
    summary:
      'Design and launch resilient internal business systems or customer-facing SaaS applications backed by clean TypeScript APIs.',
    points: [
      'Multi-tenant architecture and permission controls',
      'REST API design with strict Zod input validation',
      'Responsive administrative portals and reporting tools',
      'Maintainable codebases ready for internal handoff or growth',
    ],
    icon: Layers,
  },
  {
    id: 'ai-automation',
    badge: '03 / Intelligent Systems',
    title: 'AI & Process Automation',
    summary:
      'Integrate practical AI assistants and automated backend pipelines that reduce repetitive manual work while keeping humans in control.',
    points: [
      'Context-aware inquiry triage and support assistants',
      'Automated email, webhook, and notification routing',
      'Document summarization and structured data extraction',
      'Clear guardrails and predictable API usage patterns',
    ],
    icon: Cpu,
  },
  {
    id: 'cloud-reliability',
    badge: '04 / Infrastructure',
    title: 'Cloud Security & Reliability',
    summary:
      'Deploy applications with confidence using containerized environments, automated CI/CD builds, and proactive technical care.',
    points: [
      'Containerized Docker & managed cloud deployments',
      'Security headers, rate limiting, and HTTPS enforcement',
      'Health checks, logging, and database backup guidance',
      'Structured ongoing maintenance and dependency patching',
    ],
    icon: ShieldCheck,
  },
];

export default async function ItSolutionsPage() {
  const siteContent = await publicApi.getSiteContent();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-20">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
            IT Solutions
          </span>
          <StaggeredHeading
            text="Strategic Technology Systems Designed for Real Operations."
            highlightWords={['Strategic', 'Technology', 'Real', 'Operations']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold leading-tight text-[#14243B] sm:text-5xl"
          />
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Beyond individual websites or scripts, we architect cohesive IT solutions
            that connect user experience, business logic, cloud infrastructure, and
            automation into one dependable system.
          </p>
        </div>
      </section>

      <section className="bg-white py-20 text-[#14243B]">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {SOLUTION_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.id}
                id={pillar.id}
                className="scroll-mt-28 grid items-center gap-8 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 shadow-sm sm:p-10 lg:grid-cols-12"
              >
                <div className="lg:col-span-6">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#2563EB]">
                      {pillar.badge}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#14243B] sm:text-3xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#475569]">
                    {pillar.summary}
                  </p>
                  <div className="mt-6">
                    <Link
                      href={`/get-started?service=${encodeURIComponent(pillar.title)}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Discuss This Solution</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {pillar.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-white p-4 text-sm font-medium text-[#14243B]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <TechEcosystemSection />
      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
