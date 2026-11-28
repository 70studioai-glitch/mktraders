"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Phone,
  MessageCircle,
  MapPin,
  ShieldCheck,
  FileCheck2,
  Clock,
  Lock,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";

export function SiteFooter() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#0a2548] text-slate-300 border-t border-slate-800 pb-18 sm:pb-0">
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-16 rounded-lg bg-white p-1 overflow-hidden">
                <Image
                  src="/images/mk-traders-logo.jpeg"
                  alt="MK Traders Logo"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-white tracking-tight">
                  MK TRADERS
                </p>
                <p className="text-xs font-medium text-emerald-300">
                  Authorized E-Waste &amp; Cable Recycler
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-300/90">
              {COMPANY.tagline} Serving corporate offices, IT parks, data
              centres, and industrial facilities across Maharashtra and India
              with compliant dismantling and high-yield resource recovery.
            </p>
            <div className="pt-1 space-y-2 text-xs">
              <div className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-emerald-200 font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>
                  MPCB Consented (400 MT/A E-Waste &amp; 1000 MT/A Cable)
                </span>
              </div>
              <div className="inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1.5 text-sky-200 font-medium">
                <FileCheck2 className="h-4 w-4 text-sky-400 shrink-0" />
                <span>CPCB EPR Registration Completed</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/e-waste-recycling"
                  className="hover:text-emerald-300 transition-colors"
                >
                  E-Waste Recycling
                </Link>
              </li>
              <li>
                <Link
                  href="/it-asset-disposal"
                  className="hover:text-emerald-300 transition-colors"
                >
                  IT Asset Disposal (ITAD)
                </Link>
              </li>
              <li>
                <Link
                  href="/copper-cable-recycling"
                  className="hover:text-emerald-300 transition-colors"
                >
                  Copper &amp; Cable Recycling
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="hover:text-emerald-300 transition-colors"
                >
                  Industries We Serve
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Compliance Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Company &amp; Compliance
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="hover:text-emerald-300 transition-colors"
                >
                  About MK Traders
                </Link>
              </li>
              <li>
                <Link
                  href="/compliance"
                  className="hover:text-emerald-300 transition-colors"
                >
                  Compliance &amp; MPCB Certificate
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-emerald-300 transition-colors"
                >
                  Contact &amp; Pickup Request
                </Link>
              </li>
              <li>
                <Link
                  href="/contact#quotation"
                  className="hover:text-emerald-300 transition-colors"
                >
                  Request Bulk Quotation
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Verified Facility Contact */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-white mb-4">
              Facility &amp; Contact
            </h3>
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="h-4 w-4 text-emerald-400 mt-1 shrink-0" />
              <div>
                <p className="font-semibold text-white">{COMPANY.legalName}</p>
                <p>{COMPANY.address.line1}</p>
                <p>{COMPANY.address.line2}</p>
              </div>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
              <a
                href={COMPANY.phoneHref}
                className="font-semibold text-white hover:text-emerald-300 transition-colors"
              >
                {COMPANY.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm">
              <Clock className="h-4 w-4 text-sky-400 shrink-0" />
              <span>{COMPANY.businessHours}</span>
            </div>
            <div className="pt-2">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0e8a44] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0a6c35] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 {COMPANY.legalName} ({COMPANY.fullBrandName}). All rights reserved.
          </p>
          <p>
            MPCB Consent Order UAN: {COMPANY.compliance.mpcb.uanNo} • Valid up to{" "}
            {COMPANY.compliance.mpcb.validUpto}
          </p>
        </div>
      </div>
    </footer>
  );
}
