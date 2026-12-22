'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { RefreshCw } from 'lucide-react';

export default function GlobalRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[TheniTech Client Error]', error);
  }, [error]);

  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#F8FAFC] px-4 py-24 text-center">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-10 shadow-lg">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2563EB]">
          Recovery Mode
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold text-[#14243B] sm:text-3xl">
          Something Interrupted This View
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          A temporary rendering issue occurred. Please reload this view or return to
          the homepage.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Reload View</span>
          </button>
          <Link
            href="/"
            className="rounded-xl border border-slate-200 bg-[#F3F7FC] px-5 py-2.5 text-sm font-semibold text-[#14243B] hover:border-[#2563EB]/40"
          >
            Go Home
          </Link>
        </div>
      </div>
    </section>
  );
}
