import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for TheniTech IT Services & Consultancy explaining how inquiry data and technical logs are handled.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-[#071426] pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
          Legal Documentation
        </span>
        <h1 className="mt-3 font-display text-4xl font-extrabold text-[#F8FAFC]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#A9B9CE]">
          Last updated: {new Date().getFullYear()} &middot; TheniTech IT Services &amp;
          Consultancy
        </p>

        <div className="mt-10 space-y-8 rounded-3xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-7 text-sm leading-relaxed text-[#A9B9CE] sm:p-10 sm:text-base">
          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              1. Information We Collect
            </h2>
            <p className="mt-2.5">
              When you submit a contact inquiry or project consultation request on our
              website, we collect the information you voluntarily provide—including your
              name, email address, phone number, company name (if provided), selected
              service, optional budget/timeline preferences, and project message.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              2. How We Use Submitted Information
            </h2>
            <p className="mt-2.5">
              Your details are used solely to review your inquiry, communicate with you
              regarding your requested IT or software consultancy services, send
              confirmation notifications when email delivery is active, and maintain
              internal inquiry records. We do not sell or rent your personal contact
              information to third parties.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              3. Security &amp; Data Storage
            </h2>
            <p className="mt-2.5">
              Inquiry records are validated on both client and server and stored in a
              protected database with access restricted to authorized administrators.
              Administrative authentication uses hashed passwords, HTTP-only session
              cookies, security headers, and rate-limiting protections.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              4. Cookies &amp; Essential Technical Storage
            </h2>
            <p className="mt-2.5">
              Public visitors can browse the website without tracking cookies. When an
              authorized administrator signs in to the Admin Portal, an essential
              HTTP-only authentication cookie is used strictly to maintain the signed-in
              session.
            </p>
          </div>

          <div>
            <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
              5. Your Rights &amp; Contact
            </h2>
            <p className="mt-2.5">
              You may request correction or deletion of inquiry records you previously
              submitted by reaching out through our{' '}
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
