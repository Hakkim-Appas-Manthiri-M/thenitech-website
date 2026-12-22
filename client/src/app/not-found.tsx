import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#F3F7FC] px-4 pt-24 pb-20 text-center">
      <div className="max-w-lg rounded-3xl border border-slate-200 bg-white p-10 shadow-lg">
        <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2563EB]">
          404 // Route Not Found
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[#14243B] sm:text-4xl">
          Page Not Available
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#475569]">
          The requested page could not be located or has moved. Use the button below to
          return to the TheniTech homepage.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
