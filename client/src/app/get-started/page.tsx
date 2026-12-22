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
      <section className="relative overflow-hidden bg-[#071426] pt-32 pb-16">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#0B1D35] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Compass className="h-3.5 w-3.5" />
            Project Consultation
          </span>
          <StaggeredHeading
            text="Start Your Project With a Focused Consultation."
            highlightWords={['Focused', 'Consultation']}
            as="h1"
            className="mt-5 max-w-4xl font-display text-4xl font-extrabold text-[#F8FAFC] sm:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A9B9CE] sm:text-lg">
            Tell us what you want to build or modernize. We will prepare for a
            structured discovery session covering scope, architecture, and practical
            delivery steps.
          </p>
        </div>
      </section>

      <section className="bg-[#0B1D35] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#102743]/70 p-7 shadow-card-dark sm:p-10 lg:col-span-8">
            <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
              Project Consultation Brief
            </h2>
            <p className="mt-2 mb-7 text-sm text-[#A9B9CE]">
              Provide as much context as you currently have—no rigid specification
              required to begin.
            </p>
            <InquiryForm
              services={services}
              inquiryType="consultation"
              defaultService={service || ''}
              variant="dark"
            />
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7">
              <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                Consultation Agenda
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-[#A9B9CE]">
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
                  <li key={item.step} className="rounded-2xl border border-[#A9B9CE]/10 bg-[#0B1D35] p-4">
                    <p className="text-xs font-mono font-semibold text-[#22D3EE]">
                      {item.step}
                    </p>
                    <p className="mt-1 text-sm text-[#F8FAFC]/90">{item.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#22D3EE]/25 bg-[#102743]/60 p-7">
              <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                No Obligation Discovery
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A9B9CE]">
                {[
                  'Direct conversation with technical leads',
                  'Honest feasibility & scope recommendations',
                  'Confidentiality respected for your ideas',
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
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
