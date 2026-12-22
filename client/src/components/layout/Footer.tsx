'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUp, Github, Instagram, Linkedin, Mail, MapPin, Phone, X } from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import type { ServiceItem, SiteContentData } from '@/types';

interface FooterProps {
  services: ServiceItem[];
  siteContent: SiteContentData;
}

export const Footer: React.FC<FooterProps> = ({ services, siteContent }) => {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-slate-200 bg-[#EFF4FB] text-[#475569]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="TheniTech Home">
              <BrandLogo variant="light" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#475569]">
              Engineering Digital Possibilities. Building Tomorrow. We partner with
              organizations to design, engineer, and support reliable software,
              web platforms, and intelligent IT solutions.
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {[
                {
                  label: 'LinkedIn',
                  href: siteContent.socialLinks?.linkedin || 'https://linkedin.com',
                  icon: Linkedin,
                },
                {
                  label: 'GitHub',
                  href: siteContent.socialLinks?.github || 'https://github.com',
                  icon: Github,
                },
                {
                  label: 'X',
                  href: siteContent.socialLinks?.x || 'https://x.com',
                  icon: X,
                },
                {
                  label: 'Instagram',
                  href: siteContent.socialLinks?.instagram || 'https://instagram.com',
                  icon: Instagram,
                },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#334155] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#14243B]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'About Us', href: '/about' },
                { label: 'IT Solutions', href: '/it-solutions' },
                { label: 'Projects', href: '/projects' },
                { label: 'Contact', href: '/contact' },
                { label: 'Get Started', href: '/get-started' },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#2563EB]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#14243B]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.slice(0, 6).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#2563EB]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#14243B]">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <a
                  href={`mailto:${siteContent.contactEmail}`}
                  className="break-all transition-colors hover:text-[#14243B]"
                >
                  {siteContent.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>{siteContent.contactPhone}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>{siteContent.contactAddress}</span>
              </li>
            </ul>
            <p className="mt-3 text-[11px] text-[#64748B]">
              Placeholder contact details can be updated anytime from the Admin Dashboard.
            </p>
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200/90 pt-8 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#64748B]">
            <span>&copy; 2026 TheniTech. All rights reserved.</span>
            <Link href="/privacy-policy" className="hover:text-[#2563EB]">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#2563EB]">
              Terms &amp; Conditions
            </Link>
            <Link href="/admin" className="hover:text-[#2563EB]">
              Admin Portal
            </Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#14243B] shadow-sm transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB]"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
