'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { zodResolver } from '@hookform/resolvers/zod';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { publicApi } from '@/lib/api';
import type { ServiceItem } from '@/types';

const inquiryFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(6, 'Please enter a valid phone number.'),
  company: z.string().trim().optional(),
  service: z.string().trim().min(2, 'Please select a required service.'),
  budget: z.string().optional(),
  timeline: z.string().optional(),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief overview of your project (at least 10 characters).')
    .max(4000),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please accept our privacy policy before submitting.',
  }),
  website: z.string().max(0).optional(),
});

type InquiryFormValues = z.infer<typeof inquiryFormSchema>;

interface InquiryFormProps {
  services: ServiceItem[];
  inquiryType?: 'contact' | 'consultation';
  defaultService?: string;
  variant?: 'dark' | 'light';
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  services,
  inquiryType = 'contact',
  defaultService = '',
  variant = 'light',
}) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquiryFormSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      service: defaultService || (services[0]?.title ?? 'Website Design & Development'),
      budget: '',
      timeline: '',
      message: '',
      consent: false,
      website: '',
    },
  });

  const onSubmit = async (values: InquiryFormValues) => {
    setServerError(null);
    setSuccessMessage(null);
    try {
      const response = await publicApi.submitInquiry({
        ...values,
        inquiryType,
      });
      setSuccessMessage(
        response.message ||
          'Thank you! Your inquiry has been received. Our team will respond shortly.'
      );
      reset({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: defaultService || (services[0]?.title ?? ''),
        budget: '',
        timeline: '',
        message: '',
        consent: false,
        website: '',
      });
    } catch (error) {
      setServerError(
        error instanceof Error
          ? error.message
          : 'Unable to submit your request right now. Please try again.'
      );
    }
  };

  const isDark = variant === 'dark';
  const labelClass = isDark
    ? 'block text-xs font-semibold uppercase tracking-wider text-[#A9B9CE]'
    : 'block text-xs font-semibold uppercase tracking-wider text-[#334155]';
  const inputClass = isDark
    ? 'mt-2 w-full rounded-xl border border-[#A9B9CE]/20 bg-[#071426]/85 px-4 py-3 text-sm text-[#F8FAFC] placeholder-[#A9B9CE]/50 transition-colors focus:border-[#22D3EE] focus:outline-none'
    : 'mt-2 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm text-[#14243B] placeholder-[#64748B] transition-colors focus:border-[#2563EB] focus:bg-white focus:outline-none';
  const optionClass = isDark ? 'bg-[#071426] text-[#F8FAFC]' : 'bg-white text-[#14243B]';

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${inquiryType}`}>Website</label>
        <input
          id={`website-${inquiryType}`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register('website')}
        />
      </div>

      {successMessage && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="font-semibold text-emerald-800">Request Submitted</p>
            <p className="mt-1 leading-relaxed">{successMessage}</p>
          </div>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div>
            <p className="font-semibold text-rose-800">Submission Notice</p>
            <p className="mt-1 leading-relaxed">{serverError}</p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClass}>
            Full Name *
          </label>
          <input
            id="name"
            type="text"
            placeholder="Alex Morgan"
            {...register('name')}
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className={labelClass}>
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            placeholder="alex@company.com"
            {...register('email')}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClass}>
            Phone Number *
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="+1 (555) 234-5678"
            {...register('phone')}
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className={labelClass}>
            Company Name (Optional)
          </label>
          <input
            id="company"
            type="text"
            placeholder="Your organization"
            {...register('company')}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="service" className={labelClass}>
            Service Required *
          </label>
          <select id="service" {...register('service')} className={inputClass}>
            {services.map((srv) => (
              <option key={srv.slug} value={srv.title} className={optionClass}>
                {srv.title}
              </option>
            ))}
            <option value="Custom IT Consultation" className={optionClass}>
              Custom IT Consultation
            </option>
          </select>
          {errors.service && (
            <p className="mt-1.5 text-xs text-rose-600">{errors.service.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="budget" className={labelClass}>
            Project Budget (Optional)
          </label>
          <select id="budget" {...register('budget')} className={inputClass}>
            <option value="" className={optionClass}>
              Prefer to discuss
            </option>
            <option value="Under $5,000" className={optionClass}>
              Under $5,000
            </option>
            <option value="$5,000 – $15,000" className={optionClass}>
              $5,000 – $15,000
            </option>
            <option value="$15,000 – $40,000" className={optionClass}>
              $15,000 – $40,000
            </option>
            <option value="$40,000+" className={optionClass}>
              $40,000+
            </option>
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className={labelClass}>
            Project Timeline (Optional)
          </label>
          <select id="timeline" {...register('timeline')} className={inputClass}>
            <option value="" className={optionClass}>
              Flexible / Exploring
            </option>
            <option value="Immediate (2–4 weeks)" className={optionClass}>
              Immediate (2–4 weeks)
            </option>
            <option value="1–3 months" className={optionClass}>
              1–3 months
            </option>
            <option value="3–6 months" className={optionClass}>
              3–6 months
            </option>
            <option value="Ongoing partnership" className={optionClass}>
              Ongoing partnership
            </option>
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Project Details / Message *
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Describe your business goals, technical requirements, or questions..."
          {...register('message')}
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-rose-600">{errors.message.message}</p>
        )}
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            {...register('consent')}
            className="mt-1 h-4 w-4 rounded border-slate-300 text-[#2563EB] focus:ring-[#2563EB]"
          />
          <span className={isDark ? 'text-xs text-[#A9B9CE]' : 'text-xs text-[#475569]'}>
            I agree to TheniTech storing and reviewing my inquiry details in accordance
            with the{' '}
            <Link href="/privacy-policy" className="font-medium text-[#2563EB] underline">
              Privacy Policy
            </Link>
            .
          </span>
        </label>
        {errors.consent && (
          <p className="mt-1.5 text-xs text-rose-600">{errors.consent.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(37,99,235,0.45)] transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending Request...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>
              {inquiryType === 'consultation'
                ? 'Request Consultation'
                : 'Submit Inquiry'}
            </span>
          </>
        )}
      </button>
    </form>
  );
};
