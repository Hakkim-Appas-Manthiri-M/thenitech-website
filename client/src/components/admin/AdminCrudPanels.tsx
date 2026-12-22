'use client';

import React, { useState } from 'react';
import { Check, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { adminApi } from '@/lib/api';
import { slugify } from '@/lib/utils';
import type { FaqItem, ProjectItem, ServiceItem, TestimonialItem } from '@/types';

const inputStyle =
  'w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#14243B] placeholder-[#64748B] focus:border-[#2563EB] focus:bg-white focus:outline-none';

/* ==================== SERVICES MANAGER ==================== */
export const ServicesAdminPanel: React.FC<{
  services: ServiceItem[];
  token: string;
  onRefresh: () => Promise<void>;
  onNotice: (msg: string, isError?: boolean) => void;
}> = ({ services, token, onRefresh, onNotice }) => {
  const [editing, setEditing] = useState<Partial<ServiceItem> | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = () =>
    setEditing({
      title: '',
      slug: '',
      tagline: '',
      description: '',
      overview: '',
      features: [],
      deliverables: [],
      technologies: [],
      icon: 'Code2',
      order: services.length + 1,
      active: true,
    });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const payload = {
        ...editing,
        slug: editing.slug || slugify(editing.title || ''),
      };
      if (editing._id) {
        await adminApi.updateService(editing._id, payload, token);
        onNotice('Service updated.');
      } else {
        await adminApi.createService(payload, token);
        onNotice('Service created.');
      }
      setEditing(null);
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Failed to save service.', true);
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (srv: ServiceItem) => {
    if (!srv._id) return;
    try {
      await adminApi.updateService(srv._id, { active: !srv.active }, token);
      onNotice(`Service "${srv.title}" ${!srv.active ? 'activated' : 'hidden'}.`);
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Update failed.', true);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm('Delete this service?')) return;
    try {
      await adminApi.deleteService(id, token);
      onNotice('Service deleted.');
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Delete failed.', true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#14243B]">
            Manage Services
          </h2>
          <p className="text-xs text-[#475569]">
            Toggle service visibility so only active company offerings appear publicly.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#2563EB]/25 bg-white p-5 shadow-sm"
        >
          <h3 className="font-display text-base font-bold text-[#14243B]">
            {editing._id ? 'Edit Service' : 'New Service'}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Title *</label>
              <input
                required
                value={editing.title || ''}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: e.target.value,
                    slug: editing._id ? editing.slug : slugify(e.target.value),
                  })
                }
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Slug *</label>
              <input
                required
                value={editing.slug || ''}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className={inputStyle}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Icon Key</label>
              <select
                value={editing.icon || 'Code2'}
                onChange={(e) => setEditing({ ...editing, icon: e.target.value })}
                className={inputStyle}
              >
                {['Globe', 'Code2', 'Smartphone', 'Layers', 'Bot', 'Cloud', 'Compass', 'LifeBuoy', 'Cpu'].map(
                  (ic) => (
                    <option key={ic} value={ic}>
                      {ic}
                    </option>
                  )
                )}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Display Order</label>
              <input
                type="number"
                value={editing.order ?? 0}
                onChange={(e) =>
                  setEditing({ ...editing, order: Number(e.target.value) })
                }
                className={inputStyle}
              />
            </div>
            <div className="flex items-end pb-2">
              <label className="flex items-center gap-2 text-sm text-[#14243B]">
                <input
                  type="checkbox"
                  checked={Boolean(editing.active)}
                  onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
                />
                <span>Active / Public</span>
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">Short Description *</label>
            <textarea
              required
              rows={2}
              value={editing.description || ''}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">
              Features (comma-separated)
            </label>
            <input
              value={(editing.features || []).join(', ')}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  features: e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className={inputStyle}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">
              Technologies (comma-separated)
            </label>
            <input
              value={(editing.technologies || []).join(', ')}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  technologies: e.target.value
                    .split(',')
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className={inputStyle}
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              {saving ? 'Saving...' : 'Save Service'}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs text-[#475569]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-3">
        {services.map((srv) => (
          <div
            key={srv._id || srv.slug}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <span className="font-display text-sm font-bold text-[#14243B]">
                  {srv.title}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    srv.active
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-[#475569]'
                  }`}
                >
                  {srv.active ? 'Active' : 'Hidden'}
                </span>
              </div>
              <p className="mt-1 text-xs text-[#475569]">{srv.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleActive(srv)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-[#475569] hover:text-[#14243B]"
              >
                {srv.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                <span>{srv.active ? 'Hide' : 'Activate'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing(srv)}
                className="rounded-lg border border-[#2563EB]/25 bg-[#EFF6FF] px-3 py-1.5 text-xs font-medium text-[#2563EB]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(srv._id)}
                aria-label={`Delete ${srv.title}`}
                className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== PROJECTS MANAGER ==================== */
export const ProjectsAdminPanel: React.FC<{
  projects: ProjectItem[];
  token: string;
  onRefresh: () => Promise<void>;
  onNotice: (msg: string, isError?: boolean) => void;
}> = ({ projects, token, onRefresh, onNotice }) => {
  const [editing, setEditing] = useState<Partial<ProjectItem> | null>(null);
  const [saving, setSaving] = useState(false);

  const openNew = () =>
    setEditing({
      title: '',
      slug: '',
      category: 'Software Development',
      description: '',
      challenge: '',
      solution: '',
      features: [],
      technologies: [],
      thumbnail: '/images/project-ops-portal.jpg',
      gallery: ['/images/project-ops-portal.jpg'],
      results: [],
      isSample: false,
      featured: false,
      published: true,
      order: projects.length + 1,
    });

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const payload = {
        ...editing,
        slug: editing.slug || slugify(editing.title || ''),
      };
      if (editing._id) {
        await adminApi.updateProject(editing._id, payload, token);
        onNotice('Project updated.');
      } else {
        await adminApi.createProject(payload, token);
        onNotice('Project created.');
      }
      setEditing(null);
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Failed to save project.', true);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm('Delete this project?')) return;
    try {
      await adminApi.deleteProject(id, token);
      onNotice('Project deleted.');
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Delete failed.', true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[#14243B]">
            Manage Projects
          </h2>
          <p className="text-xs text-[#475569]">
            Publish real client projects or keep sample demonstrations clearly labeled.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#2563EB]/25 bg-white p-5 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Title *</label>
              <input
                required
                value={editing.title || ''}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    title: e.target.value,
                    slug: editing._id ? editing.slug : slugify(e.target.value),
                  })
                }
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Category *</label>
              <input
                required
                value={editing.category || ''}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className={inputStyle}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Slug *</label>
              <input
                required
                value={editing.slug || ''}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Thumbnail URL *</label>
              <input
                required
                value={editing.thumbnail || ''}
                onChange={(e) => setEditing({ ...editing, thumbnail: e.target.value })}
                className={inputStyle}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">Description *</label>
            <textarea
              required
              rows={2}
              value={editing.description || ''}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              className={inputStyle}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Challenge *</label>
              <textarea
                required
                rows={3}
                value={editing.challenge || ''}
                onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Solution *</label>
              <textarea
                required
                rows={3}
                value={editing.solution || ''}
                onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
                className={inputStyle}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">
                Technologies (comma-separated)
              </label>
              <input
                value={(editing.technologies || []).join(', ')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    technologies: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">
                Features (comma-separated)
              </label>
              <input
                value={(editing.features || []).join(', ')}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    features: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className={inputStyle}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 text-xs text-[#14243B]">
              <input
                type="checkbox"
                checked={Boolean(editing.published)}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              <span>Published</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-[#14243B]">
              <input
                type="checkbox"
                checked={Boolean(editing.featured)}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              <span>Featured</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-[#14243B]">
              <input
                type="checkbox"
                checked={Boolean(editing.isSample)}
                onChange={(e) => setEditing({ ...editing, isSample: e.target.checked })}
              />
              <span>Mark as Sample Demo</span>
            </label>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white"
            >
              {saving ? 'Saving...' : 'Save Project'}
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs text-[#475569]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-3">
        {projects.map((proj) => (
          <div
            key={proj._id || proj.slug}
            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-bold text-[#14243B]">
                  {proj.title}
                </span>
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                  {proj.category}
                </span>
                {proj.isSample && (
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    Sample Demo
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-[#475569]">{proj.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(proj)}
                className="rounded-lg border border-[#2563EB]/25 bg-[#EFF6FF] px-3 py-1.5 text-xs font-medium text-[#2563EB]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(proj._id)}
                aria-label={`Delete ${proj.title}`}
                className="rounded-lg border border-rose-200 p-1.5 text-rose-600 hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== FAQS MANAGER ==================== */
export const FaqsAdminPanel: React.FC<{
  faqs: FaqItem[];
  token: string;
  onRefresh: () => Promise<void>;
  onNotice: (msg: string, isError?: boolean) => void;
}> = ({ faqs, token, onRefresh, onNotice }) => {
  const [editing, setEditing] = useState<Partial<FaqItem> | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      if (editing._id) {
        await adminApi.updateFaq(editing._id, editing, token);
        onNotice('FAQ updated.');
      } else {
        await adminApi.createFaq(editing, token);
        onNotice('FAQ created.');
      }
      setEditing(null);
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Save failed.', true);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm('Delete this FAQ?')) return;
    try {
      await adminApi.deleteFaq(id, token);
      onNotice('FAQ deleted.');
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Delete failed.', true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-[#14243B]">Manage FAQs</h2>
        <button
          type="button"
          onClick={() =>
            setEditing({
              question: '',
              answer: '',
              category: 'General',
              order: faqs.length + 1,
              active: true,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add FAQ
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#2563EB]/25 bg-white p-5 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Question *</label>
              <input
                required
                value={editing.question || ''}
                onChange={(e) => setEditing({ ...editing, question: e.target.value })}
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Category *</label>
              <input
                required
                value={editing.category || ''}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className={inputStyle}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">Answer *</label>
            <textarea
              required
              rows={3}
              value={editing.answer || ''}
              onChange={(e) => setEditing({ ...editing, answer: e.target.value })}
              className={inputStyle}
            />
          </div>
          <label className="flex items-center gap-2 text-xs text-[#14243B]">
            <input
              type="checkbox"
              checked={Boolean(editing.active)}
              onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
            />
            <span>Active on website</span>
          </label>
          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white"
            >
              Save FAQ
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs text-[#475569]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {faqs.map((faq) => (
          <div
            key={faq._id || faq.question}
            className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div>
              <span className="text-[11px] font-mono font-semibold text-[#2563EB]">
                {faq.category} {faq.active ? '' : '(Hidden)'}
              </span>
              <p className="mt-1 font-display text-sm font-bold text-[#14243B]">
                {faq.question}
              </p>
              <p className="mt-1 text-xs text-[#475569]">{faq.answer}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setEditing(faq)}
                className="rounded-lg border border-[#2563EB]/25 bg-[#EFF6FF] px-3 py-1.5 text-xs font-medium text-[#2563EB]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(faq._id)}
                className="rounded-lg border border-rose-200 p-1.5 text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== TESTIMONIALS MANAGER ==================== */
export const TestimonialsAdminPanel: React.FC<{
  testimonials: TestimonialItem[];
  token: string;
  onRefresh: () => Promise<void>;
  onNotice: (msg: string, isError?: boolean) => void;
}> = ({ testimonials, token, onRefresh, onNotice }) => {
  const [editing, setEditing] = useState<Partial<TestimonialItem> | null>(null);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      if (editing._id) {
        await adminApi.updateTestimonial(editing._id, editing, token);
        onNotice('Testimonial updated.');
      } else {
        await adminApi.createTestimonial(editing, token);
        onNotice('Testimonial created.');
      }
      setEditing(null);
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Save failed.', true);
    }
  };

  const toggleApprove = async (item: TestimonialItem) => {
    if (!item._id) return;
    try {
      await adminApi.updateTestimonial(item._id, { approved: !item.approved }, token);
      onNotice(`Testimonial ${!item.approved ? 'approved' : 'hidden'}.`);
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Failed.', true);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id || !confirm('Delete this testimonial?')) return;
    try {
      await adminApi.deleteTestimonial(id, token);
      onNotice('Testimonial deleted.');
      await onRefresh();
    } catch (err) {
      onNotice(err instanceof Error ? err.message : 'Delete failed.', true);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl font-bold text-[#14243B]">
            Manage Testimonials
          </h2>
          <p className="text-xs text-[#475569]">
            Approve genuine client testimonials or hide development placeholders.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            setEditing({
              clientName: '',
              designation: '',
              company: '',
              review: '',
              approved: false,
              isSample: false,
              order: testimonials.length + 1,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white"
        >
          <Plus className="h-4 w-4" /> Add Testimonial
        </button>
      </div>

      {editing && (
        <form
          onSubmit={handleSave}
          className="space-y-4 rounded-2xl border border-[#2563EB]/25 bg-white p-5 shadow-sm"
        >
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Client Name *</label>
              <input
                required
                value={editing.clientName || ''}
                onChange={(e) => setEditing({ ...editing, clientName: e.target.value })}
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Designation *</label>
              <input
                required
                value={editing.designation || ''}
                onChange={(e) => setEditing({ ...editing, designation: e.target.value })}
                className={inputStyle}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-[#475569]">Company *</label>
              <input
                required
                value={editing.company || ''}
                onChange={(e) => setEditing({ ...editing, company: e.target.value })}
                className={inputStyle}
              />
            </div>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-[#475569]">Review Quote *</label>
            <textarea
              required
              rows={3}
              value={editing.review || ''}
              onChange={(e) => setEditing({ ...editing, review: e.target.value })}
              className={inputStyle}
            />
          </div>
          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-xs text-[#14243B]">
              <input
                type="checkbox"
                checked={Boolean(editing.approved)}
                onChange={(e) => setEditing({ ...editing, approved: e.target.checked })}
              />
              <span>Approved for public site</span>
            </label>
            <label className="flex items-center gap-2 text-xs text-[#14243B]">
              <input
                type="checkbox"
                checked={Boolean(editing.isSample)}
                onChange={(e) => setEditing({ ...editing, isSample: e.target.checked })}
              />
              <span>Sample placeholder</span>
            </label>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white"
            >
              Save Testimonial
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs text-[#475569]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div
            key={t._id || t.clientName}
            className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-sm font-bold text-[#14243B]">
                  {t.clientName}
                </span>
                <span className="text-xs text-[#475569]">
                  ({t.designation}, {t.company})
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                    t.approved
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-slate-100 text-[#475569]'
                  }`}
                >
                  {t.approved ? 'Approved' : 'Hidden'}
                </span>
                {t.isSample && (
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700">
                    Placeholder
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                &ldquo;{t.review}&rdquo;
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleApprove(t)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-[#475569] hover:text-[#14243B]"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{t.approved ? 'Hide' : 'Approve'}</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing(t)}
                className="rounded-lg border border-[#2563EB]/25 bg-[#EFF6FF] px-3 py-1.5 text-xs font-medium text-[#2563EB]"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(t._id)}
                className="rounded-lg border border-rose-200 p-1.5 text-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
