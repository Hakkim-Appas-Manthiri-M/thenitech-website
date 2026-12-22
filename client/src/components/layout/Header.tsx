'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Layers,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { ServiceIcon } from '@/components/ui/ServiceIcon';
import { cn } from '@/lib/utils';
import type { ServiceItem } from '@/types';

interface HeaderProps {
  services: ServiceItem[];
}

const IT_SOLUTIONS_ITEMS = [
  {
    title: 'Digital Transformation Architecture',
    desc: 'Modernize legacy operations with unified cloud and web platforms.',
    href: '/it-solutions#digital-transformation',
    icon: Sparkles,
  },
  {
    title: 'Enterprise Software & SaaS',
    desc: 'Custom internal portals, APIs, and scalable multi-tenant products.',
    href: '/it-solutions#enterprise-software',
    icon: Layers,
  },
  {
    title: 'AI & Process Automation',
    desc: 'Practical LLM workflows, support assistants, and system integrations.',
    href: '/it-solutions#ai-automation',
    icon: Cpu,
  },
  {
    title: 'Cloud Security & Reliability',
    desc: 'Resilient hosting, CI/CD pipelines, and proactive technical care.',
    href: '/it-solutions#cloud-reliability',
    icon: ShieldCheck,
  },
];

export const Header: React.FC<HeaderProps> = ({ services }) => {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'solutions' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<'services' | 'solutions' | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  // Hide site chrome on admin login/dashboard if needed? Keeping consistent or minimal on /admin is nice,
  // actually /admin has its own dedicated topbar; let's render public header everywhere except /admin.
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname?.startsWith(href);

  return (
    <header
      ref={headerRef}
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        scrolled
          ? 'border-b border-[#A9B9CE]/15 bg-[#071426]/82 py-3 shadow-[0_12px_40px_-16px_rgba(2,8,20,0.85)] backdrop-blur-xl'
          : 'bg-transparent py-5'
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="TheniTech Home"
          className="rounded-lg focus-visible:outline-none"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          <NavLink href="/" active={pathname === '/'} label="Home" />

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'services'}
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              className={cn(
                'relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                isActive('/services')
                  ? 'text-[#F8FAFC]'
                  : 'text-[#A9B9CE] hover:text-[#F8FAFC]'
              )}
            >
              <span>Services</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  openDropdown === 'services' && 'rotate-180 text-[#22D3EE]'
                )}
              />
              {isActive('/services') && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
                />
              )}
            </button>

            <AnimatePresence>
              {openDropdown === 'services' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-[640px] -translate-x-1/2 pt-3"
                >
                  <div className="glass-panel rounded-2xl p-4 shadow-card-dark">
                    <div className="mb-3 flex items-center justify-between border-b border-[#A9B9CE]/10 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                        Core IT Services
                      </span>
                      <Link
                        href="/services"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A9B9CE] hover:text-[#F8FAFC]"
                      >
                        View all services <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {services.slice(0, 8).map((srv) => (
                        <Link
                          key={srv.slug}
                          href={`/services/${srv.slug}`}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#102743]/80"
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#0B1D35] text-[#22D3EE] transition-colors group-hover:border-[#22D3EE]/60">
                            <ServiceIcon name={srv.icon} className="h-4 w-4" />
                          </span>
                          <span>
                            <span className="block text-sm font-medium text-[#F8FAFC] group-hover:text-[#22D3EE]">
                              {srv.title}
                            </span>
                            <span className="mt-0.5 line-clamp-1 block text-xs text-[#A9B9CE]">
                              {srv.tagline || srv.description}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* IT Solutions Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('solutions')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              aria-expanded={openDropdown === 'solutions'}
              onClick={() =>
                setOpenDropdown(openDropdown === 'solutions' ? null : 'solutions')
              }
              className={cn(
                'relative inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                isActive('/it-solutions')
                  ? 'text-[#F8FAFC]'
                  : 'text-[#A9B9CE] hover:text-[#F8FAFC]'
              )}
            >
              <span>IT Solutions</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  openDropdown === 'solutions' && 'rotate-180 text-[#22D3EE]'
                )}
              />
              {isActive('/it-solutions') && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
                />
              )}
            </button>

            <AnimatePresence>
              {openDropdown === 'solutions' && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-[420px] -translate-x-1/2 pt-3"
                >
                  <div className="glass-panel rounded-2xl p-4 shadow-card-dark">
                    <div className="mb-3 flex items-center justify-between border-b border-[#A9B9CE]/10 pb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#22D3EE]">
                        Business &amp; Enterprise Solutions
                      </span>
                      <Link
                        href="/it-solutions"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#A9B9CE] hover:text-[#F8FAFC]"
                      >
                        Explore <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <div className="space-y-1.5">
                      {IT_SOLUTIONS_ITEMS.map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link
                            key={item.title}
                            href={item.href}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#102743]/80"
                          >
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#3B82F6]/25 bg-[#0B1D35] text-[#22D3EE]">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span>
                              <span className="block text-sm font-medium text-[#F8FAFC] group-hover:text-[#22D3EE]">
                                {item.title}
                              </span>
                              <span className="mt-0.5 block text-xs text-[#A9B9CE]">
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <NavLink href="/projects" active={isActive('/projects')} label="Projects" />
          <NavLink href="/about" active={isActive('/about')} label="About Us" />
          <NavLink href="/contact" active={isActive('/contact')} label="Contact" />
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <MagneticButton>
              <Link
                href="/get-started"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-5 py-2.5 text-sm font-semibold text-[#F8FAFC] shadow-glow-blue transition-all hover:brightness-110"
              >
                <span>Get Started</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#A9B9CE]/20 bg-[#0B1D35]/80 text-[#F8FAFC] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24 }}
            className="overflow-hidden border-t border-[#A9B9CE]/15 bg-[#071426]/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-2 px-4 py-5 sm:px-6">
              <MobileLink href="/" label="Home" active={pathname === '/'} />

              {/* Mobile Services Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection(mobileSection === 'services' ? null : 'services')
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-base font-medium text-[#F8FAFC] hover:bg-[#102743]/70"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-[#22D3EE] transition-transform',
                      mobileSection === 'services' && 'rotate-180'
                    )}
                  />
                </button>
                {mobileSection === 'services' && (
                  <div className="mt-1 space-y-1 pl-4">
                    <Link
                      href="/services"
                      className="block rounded-lg px-3 py-2 text-sm font-medium text-[#22D3EE]"
                    >
                      All Services Overview
                    </Link>
                    {services.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        className="block rounded-lg px-3 py-2 text-sm text-[#A9B9CE] hover:text-[#F8FAFC]"
                      >
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile IT Solutions Accordion */}
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setMobileSection(mobileSection === 'solutions' ? null : 'solutions')
                  }
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-base font-medium text-[#F8FAFC] hover:bg-[#102743]/70"
                >
                  <span>IT Solutions</span>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 text-[#22D3EE] transition-transform',
                      mobileSection === 'solutions' && 'rotate-180'
                    )}
                  />
                </button>
                {mobileSection === 'solutions' && (
                  <div className="mt-1 space-y-1 pl-4">
                    {IT_SOLUTIONS_ITEMS.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block rounded-lg px-3 py-2 text-sm text-[#A9B9CE] hover:text-[#F8FAFC]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <MobileLink href="/projects" label="Projects" active={isActive('/projects')} />
              <MobileLink href="/about" label="About Us" active={isActive('/about')} />
              <MobileLink href="/contact" label="Contact" active={isActive('/contact')} />

              <div className="pt-3">
                <Link
                  href="/get-started"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-5 py-3 text-sm font-semibold text-[#F8FAFC]"
                >
                  <span>Let&apos;s Talk / Get Started</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

function NavLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
        active ? 'text-[#F8FAFC]' : 'text-[#A9B9CE] hover:text-[#F8FAFC]'
      )}
    >
      {label}
      {active && (
        <motion.span
          layoutId="nav-active-pill"
          className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
        />
      )}
    </Link>
  );
}

function MobileLink({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        'block rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors',
        active
          ? 'bg-[#102743] text-[#22D3EE]'
          : 'text-[#F8FAFC] hover:bg-[#102743]/70'
      )}
    >
      {label}
    </Link>
  );
}
