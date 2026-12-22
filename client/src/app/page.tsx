import { AboutSection } from '@/components/home/AboutSection';
import { CapabilityStrip } from '@/components/home/CapabilityStrip';
import { FaqSection } from '@/components/home/FaqSection';
import { FeaturedProjectsSection } from '@/components/home/FeaturedProjectsSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';
import { HeroSection } from '@/components/home/HeroSection';
import { IndustriesSection } from '@/components/home/IndustriesSection';
import { ProcessTimelineSection } from '@/components/home/ProcessTimelineSection';
import { ServicesSection } from '@/components/home/ServicesSection';
import { TechEcosystemSection } from '@/components/home/TechEcosystemSection';
import { TestimonialsSection } from '@/components/home/TestimonialsSection';
import { WhyChooseSection } from '@/components/home/WhyChooseSection';
import { publicApi } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [services, projects, faqs, testimonials, siteContent] = await Promise.all([
    publicApi.getServices(),
    publicApi.getProjects(false),
    publicApi.getFaqs(),
    publicApi.getTestimonials(),
    publicApi.getSiteContent(),
  ]);

  return (
    <>
      <HeroSection siteContent={siteContent} />
      <CapabilityStrip />
      <AboutSection siteContent={siteContent} />
      <ServicesSection services={services} />
      <TechEcosystemSection />
      <FeaturedProjectsSection projects={projects} />
      <WhyChooseSection />
      <ProcessTimelineSection />
      <IndustriesSection />
      <TestimonialsSection testimonials={testimonials} />
      <FaqSection faqs={faqs} />
      <FinalCtaSection siteContent={siteContent} />
    </>
  );
}
