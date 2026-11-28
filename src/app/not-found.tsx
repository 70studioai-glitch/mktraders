import Link from "next/link";
import { ArrowLeft, Phone } from "lucide-react";
import { COMPANY } from "@/lib/company";

export default function NotFound() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="mx-auto max-w-xl text-center space-y-5">
        <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
          404 — Page Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0a2548]">
          We couldn&apos;t find that page
        </h1>
        <p className="text-slate-600 text-sm sm:text-base">
          Explore our e-waste recycling, corporate IT asset disposal, copper
          &amp; cable processing, or MPCB compliance documentation.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#0e8a44] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0a6c35]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            <Phone className="h-4 w-4 text-[#0b4f9c]" />
            <span>Contact {COMPANY.phoneDisplay}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
