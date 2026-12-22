import type { Metadata } from 'next';
import { CheckCircle2, Compass } from 'lucide-react';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { publicApi } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Get Started — Request a Project Consultation',
  description:
    'Schedule a project consultation with TheniTech. Share your goals, preferred timeline, and service requirements to begin.',
  alternates: { canonical: '/get-started' },
};

export const dynamic = 'force-dynamic';

export default async function GetStartedPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service }, services] = await Promise.all([
    searchParams,
    publicApi.getServices(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-16">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
            <Compass className="h-3.5 w-3.5" />
            Project Consultation
          </span>
          <StaggeredHeading
            text="Start Your Project With a Focused Consultation."
            highlightWords={['Focused', 'Consultation']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold text-[#14243B] sm:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Tell us what you want to build or modernize. We will prepare for a
            structured discovery session covering scope, architecture, and practical
            delivery steps.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F7FC] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md sm:p-10 lg:col-span-8">
            <h2 className="font-display text-2xl font-bold text-[#14243B]">
              Project Consultation Brief
            </h2>
            <p className="mt-2 mb-7 text-sm text-[#475569]">
              Provide as much context as you currently have—no rigid specification
              required to begin.
            </p>
            <InquiryForm
              services={services}
              inquiryType="consultation"
              defaultService={service || ''}
              variant="light"
            />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h3 className="font-display text-lg font-bold text-[#14243B]">
                Consultation Agenda
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-[#475569]">
                {[
                  {
                    step: '01 / Goals & Context',
                    desc: 'Clarify the business problem, users, and key workflows.',
                  },
                  {
                    step: '02 / Technical Options',
                    desc: 'Discuss architecture, integrations, and maintainable tech choices.',
                  },
                  {
                    step: '03 / Phased Roadmap',
                    desc: 'Outline sensible milestones, timeline windows, and support options.',
                  },
                ].map((item) => (
                  <li key={item.step} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4">
                    <p className="text-xs font-mono font-semibold text-[#2563EB]">
                      {item.step}
                    </p>
                    <p className="mt-1 text-sm text-[#14243B]">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#2563EB]/20 bg-white p-7 shadow-sm">
              <h3 className="font-display text-base font-bold text-[#14243B]">
                No Obligation Discovery
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                {[
                  'Direct conversation with technical leads',
                  'Honest feasibility & scope recommendations',
                  'Confidentiality respected for your ideas',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
