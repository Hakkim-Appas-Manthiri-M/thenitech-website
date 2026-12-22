'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  FolderKanban,
  HelpCircle,
  Inbox,
  LayoutDashboard,
  Loader2,
  Lock,
  LogOut,
  MessageSquareQuote,
  Settings,
  Trash2,
  Wrench,
} from 'lucide-react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import {
  FaqsAdminPanel,
  ProjectsAdminPanel,
  ServicesAdminPanel,
  TestimonialsAdminPanel,
} from '@/components/admin/AdminCrudPanels';
import { adminApi, publicApi } from '@/lib/api';
import type {
  AdminUserProfile,
  ContactInquiryItem,
  FaqItem,
  InquiryStatus,
  ProjectItem,
  ServiceItem,
  SiteContentData,
  TestimonialItem,
} from '@/types';

type AdminTab =
  | 'overview'
  | 'inquiries'
  | 'services'
  | 'projects'
  | 'faqs'
  | 'testimonials'
  | 'content';

const TOKEN_STORAGE_KEY = 'thenitech_admin_session_token';

export const AdminDashboardClient: React.FC = () => {
  const [token, setToken] = useState<string>('');
  const [admin, setAdmin] = useState<AdminUserProfile | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [tab, setTab] = useState<AdminTab>('overview');

  // Login Form State (never pre-populated with hardcoded credentials)
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Dashboard Data
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [inquiries, setInquiries] = useState<ContactInquiryItem[]>([]);
  const [inquiryFilter, setInquiryFilter] = useState<string>('all');
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>([]);
  const [siteContent, setSiteContent] = useState<SiteContentData | null>(null);
  const [notice, setNotice] = useState<{ text: string; isError?: boolean } | null>(null);

  const showNotice = useCallback((text: string, isError = false) => {
    setNotice({ text, isError });
    setTimeout(() => setNotice(null), 5000);
  }, []);

  const loadAllData = useCallback(
    async (authToken: string) => {
      try {
        const [ov, inq, srv, proj, fq, test, content] = await Promise.all([
          adminApi.getOverview(authToken),
          adminApi.getInquiries(inquiryFilter, authToken),
          adminApi.getServices(authToken),
          adminApi.getProjects(authToken),
          adminApi.getFaqs(authToken),
          adminApi.getTestimonials(authToken),
          publicApi.getSiteContent(),
        ]);
        setCounts(ov.data.counts);
        setInquiries(inq.data);
        setServices(srv.data);
        setProjects(proj.data);
        setFaqs(fq.data);
        setTestimonials(test.data);
        setSiteContent(content);
      } catch (err) {
        showNotice(
          err instanceof Error ? err.message : 'Unable to refresh admin data.',
          true
        );
      }
    },
    [inquiryFilter, showNotice]
  );

  useEffect(() => {
    const savedToken =
      typeof window !== 'undefined'
        ? sessionStorage.getItem(TOKEN_STORAGE_KEY) || ''
        : '';

    adminApi
      .me(savedToken || undefined)
      .then((res) => {
        setAdmin(res.data);
        setToken(savedToken);
        return loadAllData(savedToken);
      })
      .catch(() => {
        setAdmin(null);
      })
      .finally(() => setCheckingAuth(false));
  }, [loadAllData]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);
    setLoginError(null);
    try {
      const res = await adminApi.login(loginEmail, loginPassword);
      sessionStorage.setItem(TOKEN_STORAGE_KEY, res.token);
      setToken(res.token);
      setAdmin(res.admin);
      setLoginPassword('');
      await loadAllData(res.token);
    } catch (err) {
      setLoginError(
        err instanceof Error ? err.message : 'Authentication failed.'
      );
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await adminApi.logout().catch(() => undefined);
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken('');
    setAdmin(null);
  };

  const handleInquiryStatusChange = async (id: string, status: InquiryStatus) => {
    try {
      await adminApi.updateInquiry(id, { status }, token);
      showNotice('Inquiry status updated.');
      await loadAllData(token);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Update failed.', true);
    }
  };

  const handleInquiryDelete = async (id: string) => {
    if (!confirm('Permanently delete this inquiry?')) return;
    try {
      await adminApi.deleteInquiry(id, token);
      showNotice('Inquiry deleted.');
      await loadAllData(token);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Delete failed.', true);
    }
  };

  const handleSaveSiteContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!siteContent) return;
    try {
      await adminApi.updateSiteContent(siteContent, token);
      showNotice('Homepage & contact settings updated.');
    } catch (err) {
      showNotice(err instanceof Error ? err.message : 'Save failed.', true);
    }
  };

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071426] text-[#F8FAFC]">
        <Loader2 className="h-8 w-8 animate-spin text-[#22D3EE]" />
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#071426] px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-[#A9B9CE]/20 bg-[#0B1D35] p-8 shadow-2xl">
          <div className="flex items-center justify-between">
            <BrandLogo variant="dark" />
            <span className="inline-flex items-center gap-1 rounded-full border border-[#22D3EE]/30 bg-[#102743] px-3 py-1 text-[11px] font-mono text-[#22D3EE]">
              <Lock className="h-3 w-3" /> Admin
            </span>
          </div>

          <h1 className="mt-6 font-display text-2xl font-bold text-[#F8FAFC]">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[#A9B9CE]">
            Sign in with your provisioned administrator account to manage inquiries,
            services, projects, and site content.
          </p>

          {loginError && (
            <div className="mt-5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-xs text-rose-300">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#A9B9CE]"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@yourdomain.com"
                className="mt-1.5 w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#A9B9CE]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-1.5 w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-4 py-3 text-sm text-[#F8FAFC] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] py-3 text-sm font-semibold text-[#F8FAFC] transition-all hover:brightness-110 disabled:opacity-60"
            >
              {loginLoading ? 'Verifying...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 border-t border-[#A9B9CE]/15 pt-4 text-center">
            <Link href="/" className="text-xs text-[#A9B9CE] hover:text-[#22D3EE]">
              &larr; Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'inquiries', label: 'Inquiries', icon: Inbox },
    { id: 'services', label: 'Services', icon: Wrench },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'testimonials', label: 'Testimonials', icon: MessageSquareQuote },
    { id: 'content', label: 'Homepage Content', icon: FileText },
  ];

  return (
    <div className="min-h-screen bg-[#071426] text-[#F8FAFC]">
      {/* Admin Top Bar */}
      <header className="border-b border-[#A9B9CE]/15 bg-[#0B1D35] px-4 py-3.5 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="TheniTech Home">
              <BrandLogo variant="dark" />
            </Link>
            <span className="hidden rounded-lg border border-[#22D3EE]/30 bg-[#102743] px-2.5 py-1 text-xs font-mono text-[#22D3EE] sm:inline-block">
              Admin Control Center
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#A9B9CE] sm:inline">
              Signed in as <strong className="text-[#F8FAFC]">{admin.name}</strong>
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2 text-xs font-medium text-[#F8FAFC] hover:border-rose-400/50 hover:text-rose-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-12">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3">
          <nav className="space-y-1.5 rounded-2xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#3B82F6] text-white'
                      : 'text-[#A9B9CE] hover:bg-[#102743] hover:text-[#F8FAFC]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content Workspace */}
        <section className="lg:col-span-9">
          {notice && (
            <div
              className={`mb-5 rounded-xl border px-4 py-3 text-sm ${
                notice.isError
                  ? 'border-rose-500/35 bg-rose-500/10 text-rose-200'
                  : 'border-emerald-500/35 bg-emerald-500/10 text-emerald-200'
              }`}
            >
              {notice.text}
            </div>
          )}

          {tab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#F8FAFC]">
                  Database Overview
                </h1>
                <p className="mt-1 text-xs text-[#A9B9CE]">
                  Live counts retrieved directly from MongoDB Atlas.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Total Inquiries', value: counts.totalInquiries ?? 0 },
                  { label: 'New Inquiries', value: counts.newInquiries ?? 0 },
                  { label: 'Active Services', value: `${counts.activeServices ?? 0} / ${counts.totalServices ?? 0}` },
                  { label: 'Published Projects', value: `${counts.publishedProjects ?? 0} / ${counts.totalProjects ?? 0}` },
                  { label: 'Approved Testimonials', value: counts.approvedTestimonials ?? 0 },
                  { label: 'Active FAQs', value: counts.activeFaqs ?? 0 },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-5"
                  >
                    <p className="text-xs font-medium text-[#A9B9CE]">{stat.label}</p>
                    <p className="mt-2 font-display text-2xl font-bold text-[#22D3EE]">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'inquiries' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                  Contact &amp; Consultation Inquiries
                </h2>
                <select
                  value={inquiryFilter}
                  onChange={(e) => setInquiryFilter(e.target.value)}
                  className="rounded-xl border border-[#A9B9CE]/20 bg-[#0B1D35] px-3.5 py-2 text-xs text-[#F8FAFC]"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="in_review">In Review</option>
                  <option value="contacted">Contacted</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              {inquiries.length === 0 ? (
                <div className="rounded-2xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-10 text-center text-sm text-[#A9B9CE]">
                  No inquiries found for this filter.
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq._id}
                      className="rounded-2xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-base font-bold text-[#F8FAFC]">
                              {inq.name}
                            </span>
                            <span className="rounded-full bg-[#102743] px-2.5 py-0.5 text-[11px] font-mono text-[#22D3EE]">
                              {inq.inquiryType}
                            </span>
                            <span className="text-xs text-[#A9B9CE]">
                              {new Date(inq.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#A9B9CE]">
                            {inq.email} &middot; {inq.phone}
                            {inq.company ? ` · ${inq.company}` : ''}
                          </p>
                          <p className="mt-2 text-xs font-semibold text-[#3B82F6]">
                            Service: {inq.service}
                            {inq.budget ? ` · Budget: ${inq.budget}` : ''}
                            {inq.timeline ? ` · Timeline: ${inq.timeline}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleInquiryStatusChange(
                                inq._id,
                                e.target.value as InquiryStatus
                              )
                            }
                            className="rounded-lg border border-[#A9B9CE]/20 bg-[#071426] px-2.5 py-1.5 text-xs text-[#F8FAFC]"
                          >
                            <option value="new">New</option>
                            <option value="in_review">In Review</option>
                            <option value="contacted">Contacted</option>
                            <option value="archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => handleInquiryDelete(inq._id)}
                            aria-label="Delete inquiry"
                            className="rounded-lg border border-rose-500/30 p-1.5 text-rose-400 hover:bg-rose-500/10"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-3 rounded-xl bg-[#071426] p-3.5 text-xs leading-relaxed text-[#F8FAFC]/90">
                        {inq.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {tab === 'services' && (
            <ServicesAdminPanel
              services={services}
              token={token}
              onRefresh={() => loadAllData(token)}
              onNotice={showNotice}
            />
          )}

          {tab === 'projects' && (
            <ProjectsAdminPanel
              projects={projects}
              token={token}
              onRefresh={() => loadAllData(token)}
              onNotice={showNotice}
            />
          )}

          {tab === 'faqs' && (
            <FaqsAdminPanel
              faqs={faqs}
              token={token}
              onRefresh={() => loadAllData(token)}
              onNotice={showNotice}
            />
          )}

          {tab === 'testimonials' && (
            <TestimonialsAdminPanel
              testimonials={testimonials}
              token={token}
              onRefresh={() => loadAllData(token)}
              onNotice={showNotice}
            />
          )}

          {tab === 'content' && siteContent && (
            <form
              onSubmit={handleSaveSiteContent}
              className="space-y-5 rounded-2xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-6"
            >
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-[#22D3EE]" />
                <h2 className="font-display text-xl font-bold text-[#F8FAFC]">
                  Homepage &amp; Contact Settings
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs text-[#A9B9CE]">Hero Badge</label>
                  <input
                    value={siteContent.heroBadge}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, heroBadge: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#A9B9CE]">Hero Heading</label>
                  <input
                    value={siteContent.heroHeading}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, heroHeading: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#A9B9CE]">Hero Description</label>
                <textarea
                  rows={2}
                  value={siteContent.heroDescription}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, heroDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#A9B9CE]">About Heading</label>
                <input
                  value={siteContent.aboutHeading}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, aboutHeading: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs text-[#A9B9CE]">About Description</label>
                <textarea
                  rows={3}
                  value={siteContent.aboutDescription}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, aboutDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs text-[#A9B9CE]">Contact Email</label>
                  <input
                    type="email"
                    value={siteContent.contactEmail}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, contactEmail: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#A9B9CE]">Contact Phone</label>
                  <input
                    value={siteContent.contactPhone}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, contactPhone: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-[#A9B9CE]">Office Address</label>
                  <input
                    value={siteContent.contactAddress}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, contactAddress: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426] px-3.5 py-2.5 text-sm text-[#F8FAFC]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-6 py-2.5 text-sm font-semibold text-[#F8FAFC]"
              >
                Save Homepage &amp; Contact Settings
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};
