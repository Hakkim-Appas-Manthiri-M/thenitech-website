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
      <section className="relative overflow-hidden bg-[#071426] pt-32 pb-16">
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#22D3EE]/30 bg-[#0B1D35] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
            Contact TheniTech
          </span>
          <StaggeredHeading
            text="Let's Discuss Your Next Digital Initiative."
            highlightWords={['Next', 'Digital', 'Initiative']}
            as="h1"
            className="mt-5 max-w-3xl font-display text-4xl font-extrabold text-[#F8FAFC] sm:text-5xl"
          />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A9B9CE] sm:text-lg">
            Send us a message with your goals or questions. All inquiries are securely
            stored and reviewed directly by our team.
          </p>
        </div>
      </section>

      <section className="bg-[#0B1D35] py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details Sidebar */}
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#071426]/85 p-7">
              <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                Direct Channels
              </h2>
              <p className="mt-2 text-xs text-[#A9B9CE]">
                Placeholder contact channels below can be updated in the Admin
                Dashboard.
              </p>

              <ul className="mt-6 space-y-5 text-sm text-[#A9B9CE]">
                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102743] text-[#22D3EE]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                      Email
                    </p>
                    <a
                      href={`mailto:${siteContent.contactEmail}`}
                      className="mt-0.5 block break-all hover:text-[#22D3EE]"
                    >
                      {siteContent.contactEmail}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102743] text-[#22D3EE]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                      Phone
                    </p>
                    <p className="mt-0.5">{siteContent.contactPhone}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#102743] text-[#22D3EE]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F8FAFC]">
                      Location
                    </p>
                    <p className="mt-0.5">{siteContent.contactAddress}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#102743]/60 p-7">
              <div className="flex items-center gap-2.5 text-[#22D3EE]">
                <Clock className="h-5 w-5" />
                <h3 className="font-display text-base font-bold text-[#F8FAFC]">
                  What Happens Next
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#A9B9CE]">
                After you submit the form, your request is logged in our system and
                reviewed by an engineering lead so our reply is thoughtful and relevant.
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-[#22D3EE]">
                <ShieldCheck className="h-4 w-4" />
                <span>Protected by validation &amp; spam filtering</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#A9B9CE]/15 bg-[#102743]/65 p-7 shadow-card-dark sm:p-10 lg:col-span-8">
            <h2 className="font-display text-2xl font-bold text-[#F8FAFC]">
              Send an Inquiry
            </h2>
            <p className="mt-2 mb-7 text-sm text-[#A9B9CE]">
              Fields marked with * are required.
            </p>
            <InquiryForm services={services} inquiryType="contact" variant="dark" />
          </div>
        </div>
      </section>
    </>
  );
}
