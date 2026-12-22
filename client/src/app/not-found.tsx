import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="flex min-h-[75vh] items-center justify-center bg-[#071426] px-4 pt-24 pb-20 text-center">
      <div className="max-w-lg rounded-3xl border border-[#A9B9CE]/15 bg-[#0B1D35] p-10 shadow-card-dark">
        <span className="text-xs font-mono uppercase tracking-widest text-[#22D3EE]">
          404 // Route Not Found
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold text-[#F8FAFC] sm:text-4xl">
          Page Not Available
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#A9B9CE]">
          The requested page could not be located or has moved. Use the button below to
          return to the TheniTech homepage.
        </p>
        <Link
          href="/"
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#22D3EE] px-6 py-3 text-sm font-semibold text-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </section>
  );
}
