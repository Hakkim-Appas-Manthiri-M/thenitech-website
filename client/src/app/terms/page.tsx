import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'Terms & Conditions governing website usage and consultation requests with TheniTech IT Services & Consultancy.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <section className="bg-[#071426] pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
          Legal Documentation
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F8FAFC]">
          Terms &amp; Conditions
        </h1>
        <p className="mt-3 text-sm text-[#A9B9CE]">
          Last updated: {new Date().getFullYear()} &middot; TheniTech IT Services &amp;
          Consultancy
        </p>

        <div className="mt-10 space-y-8 rounded-3xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-7 text-sm leading-relaxed text-[#A9B9CE] sm:p-10 sm:text-base">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              1. Acceptance of Terms
            </h2>
            <p className="mt-2.5">
              By accessing and using the TheniTech website, you agree to comply with
              these Terms &amp; Conditions and all applicable laws. If you do not agree
              with any part of these terms, please refrain from using the website.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              2. Website Content &amp; Sample Demonstrations
            </h2>
            <p className="mt-2.5">
              Descriptions of services, technology capabilities, and any clearly labeled
              sample demo projects or placeholder entries are provided for informational
              purposes to illustrate technical capabilities. Specific deliverables,
              timelines, and pricing for any client engagement are governed exclusively
              by a mutually signed project agreement or statement of work.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              3. Consultations &amp; Inquiries
            </h2>
            <p className="mt-2.5">
              Submitting an inquiry or consultation request does not establish a
              binding client-agency contract until scope, terms, and deliverables are
              formally agreed in writing by both parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              4. Intellectual Property
            </h2>
            <p className="mt-2.5">
              The TheniTech brand name, geometric logo, custom copy, visual designs, and
              source materials on this website are the intellectual property of
              TheniTech unless otherwise stated. Third-party technology names referenced
              on this site belong to their respective owners and are used solely to
              describe technical compatibility.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              5. Questions
            </h2>
            <p className="mt-2.5">
              For questions regarding these Terms &amp; Conditions, please reach out via
              our{' '}
              <Link href="/contact" className="text-[#22D3EE] underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
