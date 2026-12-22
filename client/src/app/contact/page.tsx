import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { InquiryForm } from '@/components/forms/InquiryForm';
import { StaggeredHeading } from '@/components/motion/StaggeredHeading';
import { publicApi } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact TheniTech IT Services & Consultancy to discuss software development, websites, mobile applications, AI integration, or technical support.',
  alternates: { canonical: '/contact' },
};

export const dynamic = 'force-dynamic';

export default async function ContactPage() {
  const [services, siteContent] = await Promise.all([
    publicApi.getServices(),
    publicApi.getSiteContent(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F8FAFC] to-[#F3F7FC] pt-32 pb-16">
        <div className="bg-tech-grid-light pointer-events-none absolute inset-0 opacity-75" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#2563EB]/20 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#2563EB] shadow-sm">
            Contact TheniTech
          </span>
          <StaggeredHeading
            text="Let's Discuss Your Next Digital Initiative."
            highlightWords={['Next', 'Digital', 'Initiative']}
            as="h1"
            className="mt-5 max-w-3xl font-display text-4xl font-extrabold text-[#14243B] sm:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Send us a message with your goals or questions. All inquiries are securely
            stored and reviewed directly by our team.
          </p>
        </div>
      </section>

      <section className="bg-[#F3F7FC] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <h2 className="font-display text-xl font-bold text-[#14243B]">
                Direct Channels
              </h2>
              <p className="mt-2 text-xs text-[#64748B]">
                Placeholder contact channels below can be updated in the Admin
                Dashboard.
              </p>

              <ul className="mt-6 space-y-5 text-sm text-[#475569]">
                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14243B]">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteContent.contactEmail}`}
                      className="mt-0.5 block break-all hover:text-[#2563EB]"
                    >
                      {siteContent.contactEmail}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14243B]">
                      Phone
                    </p>
                    <p className="mt-0.5">{siteContent.contactPhone}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#14243B]">
                      Location
                    </p>
                    <p className="mt-0.5">{siteContent.contactAddress}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex items-center gap-2.5 text-[#2563EB]">
                <Clock className="h-5 w-5" />
                <h3 className="font-display text-base font-bold text-[#14243B]">
                  What Happens Next
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                After you submit the form, your request is logged in our system and
                reviewed by an engineering lead so our reply is thoughtful and relevant.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#2563EB]">
                <ShieldCheck className="h-4 w-4" />
                <span>Protected by validation &amp; spam filtering</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-md sm:p-10 lg:col-span-8">
            <h2 className="font-display text-2xl font-bold text-[#14243B]">
              Send an Inquiry
            </h2>
            <p className="mt-2 mb-7 text-sm text-[#475569]">
              Fields marked with * are required.
            </p>
            <InquiryForm services={services} inquiryType="contact" variant="light" />
          </div>
        </div>
      </section>
    </>
  );
}
