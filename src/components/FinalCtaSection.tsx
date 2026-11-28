import Link from "next/link";
import { ArrowRight, Phone, MessageCircle, FileSpreadsheet } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";

interface FinalCtaSectionProps {
  heading?: string;
  description?: string;
}

export function FinalCtaSection({
  heading = "Ready to Schedule Compliant E-Waste or Cable Disposal?",
  description = "Partner with an MPCB Consented & CPCB EPR Registered recycler in Thane, Maharashtra. Get rapid commercial quotations, documented pickup, and full statutory traceability.",
}: FinalCtaSectionProps) {
  return (
    <section className="bg-[#0a2548] text-white">
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 py-14 sm:py-16">
        <div className="rounded-2xl border border-white/10 bg-gradient-to-r from-white/10 via-white/5 to-emerald-500/10 p-8 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
              B2B Pickup &amp; Scrap Valuation Desk
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-white">
              {heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-200 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 shrink-0">
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0e8a44] px-5 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0a6c35] transition-colors"
            >
              <span>Request a Pickup</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact#quotation"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <FileSpreadsheet className="h-4 w-4 text-sky-300" />
              <span>Get a Quotation</span>
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <Phone className="h-4 w-4 text-emerald-300" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600/25 border border-emerald-400/40 px-5 py-3.5 text-sm font-semibold text-emerald-200 hover:bg-emerald-600/40 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
