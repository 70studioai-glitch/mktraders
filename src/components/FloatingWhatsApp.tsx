"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Mobile Bottom Action Bar (prevents floating corner pills from overlapping hero/forms/footer) */}
      <div
        role="region"
        aria-label="Quick mobile actions"
        className="fixed inset-x-0 bottom-0 z-50 sm:hidden border-t border-slate-200 bg-white/95 backdrop-blur-md px-3 py-2 shadow-[0_-4px_20px_rgba(15,23,42,0.08)]"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={COMPANY.phoneHref}
            aria-label={`Call MK Traders at ${COMPANY.phoneDisplay}`}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-bold text-[#0a2548] active:bg-slate-100"
          >
            <Phone className="h-4 w-4 text-[#0b4f9c] shrink-0" />
            <span>Call</span>
          </a>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp MK Traders E-Waste"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#0e8a44] px-2.5 text-xs font-bold text-white active:bg-[#0a6c35]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
          <Link
            href="/contact#enquiry-form"
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-lg bg-[#0a2548] px-2.5 text-xs font-bold text-white active:bg-[#0b4f9c]"
          >
            <span>Pickup</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>

      {/* Desktop/Tablet Floating WhatsApp Button */}
      <div className="hidden sm:flex fixed bottom-5 right-5 z-50">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp MK Traders E-Waste"
          className="inline-flex items-center gap-2.5 rounded-full bg-[#0e8a44] px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-emerald-950/25 hover:bg-[#0a6c35] transition-all"
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span>WhatsApp Enquiry</span>
        </a>
      </div>
    </>
  );
}
