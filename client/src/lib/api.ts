import type {
  AdminUserProfile,
  ContactInquiryItem,
  FaqItem,
  ProjectItem,
  ServiceItem,
  SiteContentData,
  TestimonialItem,
} from '@/types';
import {
  fallbackFaqs,
  fallbackProjects,
  fallbackServices,
  fallbackSiteContent,
  fallbackTestimonials,
} from './fallbackData';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  related?: T;
  source?: string;
}

async function fetchJson<T>(
  path: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options?.headers || {}),
    },
    credentials: 'include',
  });

  const payload = await response.json().catch(() => ({
    success: false,
    message: 'Invalid server response.',
  }));

  if (!response.ok) {
    throw new Error(payload.message || `Request failed (${response.status})`);
  }

  return payload as ApiResponse<T>;
}

async function safeServerGet<T>(path: string, fallback: T): Promise<T> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: 30 },
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return fallback;
    const json = (await res.json()) as ApiResponse<T>;
    if (!json || json.data === undefined || json.data === null) {
      return fallback;
    }
    if (Array.isArray(fallback) && !Array.isArray(json.data)) {
      return fallback;
    }
    return json.data;
  } catch {
    return fallback;
  }
}

function normalizeSiteContent(raw: Partial<SiteContentData> | null | undefined): SiteContentData {
  if (!raw || typeof raw !== 'object') return fallbackSiteContent;
  return {
    ...fallbackSiteContent,
    ...raw,
    heroBadge: raw.heroBadge || fallbackSiteContent.heroBadge,
    heroHeading: raw.heroHeading || fallbackSiteContent.heroHeading,
    heroDescription: raw.heroDescription || fallbackSiteContent.heroDescription,
    aboutHeading: raw.aboutHeading || fallbackSiteContent.aboutHeading,
    aboutDescription: raw.aboutDescription || fallbackSiteContent.aboutDescription,
    ctaHeading: raw.ctaHeading || fallbackSiteContent.ctaHeading,
    ctaDescription: raw.ctaDescription || fallbackSiteContent.ctaDescription,
    contactEmail: raw.contactEmail || fallbackSiteContent.contactEmail,
    contactPhone: raw.contactPhone || fallbackSiteContent.contactPhone,
    contactAddress: raw.contactAddress || fallbackSiteContent.contactAddress,
    socialLinks: {
      ...fallbackSiteContent.socialLinks,
      ...(raw.socialLinks || {}),
    },
  };
}

export const publicApi = {
  getServices: async () => {
    const data = await safeServerGet<ServiceItem[]>('/services', fallbackServices);
    return Array.isArray(data) && data.length > 0 ? data : fallbackServices;
  },
  getServiceBySlug: async (slug: string): Promise<ServiceItem | null> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`${API_BASE_URL}/services/${slug}`, {
        next: { revalidate: 30 },
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const json = (await res.json()) as ApiResponse<ServiceItem>;
        if (json?.data?.title) return json.data;
      }
    } catch {
      // Fallback below
    }
    return fallbackServices.find((s) => s.slug === slug) ?? null;
  },
  getProjects: async (featuredOnly = false) => {
    const fallback = featuredOnly
      ? fallbackProjects.filter((p) => p.featured)
      : fallbackProjects;
    const data = await safeServerGet<ProjectItem[]>(
      `/projects${featuredOnly ? '?featured=true' : ''}`,
      fallback
    );
    return Array.isArray(data) ? data : fallback;
  },
  getProjectBySlug: async (
    slug: string
  ): Promise<{ project: ProjectItem | null; related: ProjectItem[] }> => {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 3500);
      const res = await fetch(`${API_BASE_URL}/projects/${slug}`, {
        next: { revalidate: 30 },
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (res.ok) {
        const json = await res.json();
        if (json?.data?.title) {
          return {
            project: json.data,
            related: Array.isArray(json.related) ? json.related : [],
          };
        }
      }
    } catch {
      // Fallback below
    }
    const found = fallbackProjects.find((p) => p.slug === slug) ?? null;
    const related = fallbackProjects.filter((p) => p.slug !== slug).slice(0, 3);
    return { project: found, related };
  },
  getFaqs: async () => {
    const data = await safeServerGet<FaqItem[]>('/faqs', fallbackFaqs);
    return Array.isArray(data) ? data : fallbackFaqs;
  },
  getTestimonials: async () => {
    const data = await safeServerGet<TestimonialItem[]>(
      '/testimonials',
      fallbackTestimonials
    );
    return Array.isArray(data) ? data : fallbackTestimonials;
  },
  getSiteContent: async () => {
    const data = await safeServerGet<SiteContentData>(
      '/site-content',
      fallbackSiteContent
    );
    return normalizeSiteContent(data);
  },
  submitInquiry: (body: Record<string, unknown>) =>
    fetchJson<{ id: string; emailDeliveryStatus: string }>('/inquiries', {
      method: 'POST',
      body: JSON.stringify(body),
    }),
};

export const adminApi = {
  login: (email: string, password: string) =>
    fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    }).then(async (res) => {
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Sign in failed.');
      return data as { success: boolean; token: string; admin: AdminUserProfile };
    }),
  logout: () =>
    fetchJson<null>('/auth/logout', {
      method: 'POST',
    }),
  me: (token?: string) =>
    fetchJson<AdminUserProfile>('/auth/me', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  getOverview: (token?: string) =>
    fetchJson<{
      counts: Record<string, number>;
      recentInquiries: ContactInquiryItem[];
    }>('/admin/overview', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  getInquiries: (status = 'all', token?: string) =>
    fetchJson<ContactInquiryItem[]>(`/admin/inquiries?status=${status}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  updateInquiry: (
    id: string,
    payload: { status: string; adminNotes?: string },
    token?: string
  ) =>
    fetchJson<ContactInquiryItem>(`/admin/inquiries/${id}`, {
      method: 'PATCH',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  deleteInquiry: (id: string, token?: string) =>
    fetchJson<null>(`/admin/inquiries/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  getServices: (token?: string) =>
    fetchJson<ServiceItem[]>('/admin/services', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  createService: (payload: Partial<ServiceItem>, token?: string) =>
    fetchJson<ServiceItem>('/admin/services', {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  updateService: (id: string, payload: Partial<ServiceItem>, token?: string) =>
    fetchJson<ServiceItem>(`/admin/services/${id}`, {
      method: 'PATCH',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  deleteService: (id: string, token?: string) =>
    fetchJson<null>(`/admin/services/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: undefined,
    }),
  getProjects: (token?: string) =>
    fetchJson<ProjectItem[]>('/admin/projects', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  createProject: (payload: Partial<ProjectItem>, token?: string) =>
    fetchJson<ProjectItem>('/admin/projects', {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  updateProject: (id: string, payload: Partial<ProjectItem>, token?: string) =>
    fetchJson<ProjectItem>(`/admin/projects/${id}`, {
      method: 'PATCH',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  deleteProject: (id: string, token?: string) =>
    fetchJson<null>(`/admin/projects/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: undefined,
    }),
  getFaqs: (token?: string) =>
    fetchJson<FaqItem[]>('/admin/faqs', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  createFaq: (payload: Partial<FaqItem>, token?: string) =>
    fetchJson<FaqItem>('/admin/faqs', {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  updateFaq: (id: string, payload: Partial<FaqItem>, token?: string) =>
    fetchJson<FaqItem>(`/admin/faqs/${id}`, {
      method: 'PATCH',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  deleteFaq: (id: string, token?: string) =>
    fetchJson<null>(`/admin/faqs/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: undefined,
    }),
  getTestimonials: (token?: string) =>
    fetchJson<TestimonialItem[]>('/admin/testimonials', {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    }),
  createTestimonial: (payload: Partial<TestimonialItem>, token?: string) =>
    fetchJson<TestimonialItem>('/admin/testimonials', {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  updateTestimonial: (
    id: string,
    payload: Partial<TestimonialItem>,
    token?: string
  ) =>
    fetchJson<TestimonialItem>(`/admin/testimonials/${id}`, {
      method: 'PATCH',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
  deleteTestimonial: (id: string, token?: string) =>
    fetchJson<null>(`/admin/testimonials/${id}`, {
      method: 'DELETE',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: undefined,
    }),
  updateSiteContent: (payload: SiteContentData, token?: string) =>
    fetchJson<SiteContentData>('/admin/site-content', {
      method: 'PUT',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: JSON.stringify(payload),
    }),
};
