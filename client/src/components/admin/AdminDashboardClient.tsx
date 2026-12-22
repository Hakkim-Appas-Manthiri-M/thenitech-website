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

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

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
      <div className="flex min-h-screen items-center justify-center bg-[#F3F7FC] text-[#14243B]">
        <Loader2 className="h-8 w-8 animate-spin text-[#2563EB]" />
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F7FC] px-4 py-16">
        <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
          <div className="flex items-center justify-between">
            <BrandLogo variant="light" />
            <span className="inline-flex items-center gap-1 rounded-full border border-[#2563EB]/20 bg-[#EFF6FF] px-3 py-1 text-[11px] font-mono font-semibold text-[#2563EB]">
              <Lock className="h-3 w-3" /> Admin
            </span>
          </div>

          <h1 className="mt-6 font-display text-2xl font-bold text-[#14243B]">
            Administrator Sign In
          </h1>
          <p className="mt-1.5 text-sm text-[#475569]">
            Sign in with your provisioned administrator account to manage inquiries,
            services, projects, and site content.
          </p>

          {loginError && (
            <div className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-700">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#334155]"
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
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#14243B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-semibold uppercase tracking-wider text-[#334155]"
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
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#14243B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loginLoading}
              className="w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] py-3 text-sm font-semibold text-white transition-all hover:brightness-110 disabled:opacity-60"
            >
              {loginLoading ? 'Verifying...' : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-200 pt-4 text-center">
            <Link href="/" className="text-xs text-[#475569] hover:text-[#2563EB]">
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
    <div className="min-h-screen bg-[#F3F7FC] text-[#14243B]">
      {/* Admin Top Bar */}
      <header className="border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" aria-label="TheniTech Home">
              <BrandLogo variant="light" />
            </Link>
            <span className="hidden rounded-lg border border-[#2563EB]/20 bg-[#EFF6FF] px-2.5 py-1 text-xs font-mono font-semibold text-[#2563EB] sm:inline-block">
              Admin Control Center
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-[#475569] sm:inline">
              Signed in as <strong className="text-[#14243B]">{admin.name}</strong>
            </span>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2 text-xs font-medium text-[#14243B] hover:border-rose-300 hover:text-rose-600"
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
          <nav className="space-y-1.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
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
                      : 'text-[#475569] hover:bg-[#F3F7FC] hover:text-[#14243B]'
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
                  ? 'border-rose-200 bg-rose-50 text-rose-800'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800'
              }`}
            >
              {notice.text}
            </div>
          )}

          {tab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h1 className="font-display text-2xl font-bold text-[#14243B]">
                  Database Overview
                </h1>
                <p className="mt-1 text-xs text-[#475569]">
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
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <p className="text-xs font-medium text-[#475569]">{stat.label}</p>
                    <p className="mt-2 font-display text-2xl font-bold text-[#2563EB]">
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
                <h2 className="font-display text-xl font-bold text-[#14243B]">
                  Contact &amp; Consultation Inquiries
                </h2>
                <select
                  value={inquiryFilter}
                  onChange={(e) => setInquiryFilter(e.target.value)}
                  className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs text-[#14243B]"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="in_review">In Review</option>
                  <option value="contacted">Contacted</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              {inquiries.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-[#475569]">
                  No inquiries found for this filter.
                </div>
              ) : (
                <div className="space-y-3">
                  {inquiries.map((inq) => (
                    <div
                      key={inq._id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="font-display text-base font-bold text-[#14243B]">
                              {inq.name}
                            </span>
                            <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-mono font-semibold text-[#2563EB]">
                              {inq.inquiryType}
                            </span>
                            <span className="text-xs text-[#64748B]">
                              {new Date(inq.createdAt).toLocaleString()}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#475569]">
                            {inq.email} &middot; {inq.phone}
                            {inq.company ? ` · ${inq.company}` : ''}
                          </p>
                          <p className="mt-2 text-xs font-semibold text-[#2563EB]">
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
                            className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-1.5 text-xs text-[#14243B]"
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
                            className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                      <p className="mt-3 rounded-xl bg-[#F8FAFC] p-3.5 text-xs leading-relaxed text-[#334155]">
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
              className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <Settings className="h-5 w-5 text-[#2563EB]" />
                <h2 className="font-display text-xl font-bold text-[#14243B]">
                  Homepage &amp; Contact Settings
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#475569]">Hero Badge</label>
                  <input
                    value={siteContent.heroBadge}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, heroBadge: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#475569]">Hero Heading</label>
                  <input
                    value={siteContent.heroHeading}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, heroHeading: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#475569]">Hero Description</label>
                <textarea
                  rows={2}
                  value={siteContent.heroDescription}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, heroDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#475569]">About Heading</label>
                <input
                  value={siteContent.aboutHeading}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, aboutHeading: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[#475569]">About Description</label>
                <textarea
                  rows={3}
                  value={siteContent.aboutDescription}
                  onChange={(e) =>
                    setSiteContent({ ...siteContent, aboutDescription: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#475569]">Contact Email</label>
                  <input
                    type="email"
                    value={siteContent.contactEmail}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, contactEmail: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#475569]">Contact Phone</label>
                  <input
                    value={siteContent.contactPhone}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, contactPhone: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-[#475569]">Office Address</label>
                  <input
                    value={siteContent.contactAddress}
                    onChange={(e) =>
                      setSiteContent({ ...siteContent, contactAddress: e.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-2.5 text-sm font-semibold text-white"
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
