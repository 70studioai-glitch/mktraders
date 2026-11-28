import type { Metadata } from "next";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us & Pickup Request",
  description:
    "Contact MK Traders E-Waste in Valivali, Thane, Maharashtra. Call or WhatsApp +91 7208390966, view our Google Maps location, or submit an online corporate pickup or quotation request.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="B2B Enquiry & Logistics Desk"
        title="Contact MK Traders E-Waste"
        description="Request an e-waste pickup, bulk scrap quotation, or corporate ITAD consultation. Connect directly by phone, WhatsApp, or our online enquiry form."
        breadcrumbLabel="Contact Us"
        primaryCtaLabel="Call +91 7208390966"
        primaryCtaHref={COMPANY.phoneHref}
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Contact Details & Map */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-7 space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
                    Direct B2B Communication
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#0a2548]">
                    Reach Our Recycling Facility
                  </h2>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-white border border-slate-200 p-2 text-[#0e8a44] shrink-0">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Click-to-Call Phone
                      </p>
                      <a
                        href={COMPANY.phoneHref}
                        className="text-lg font-bold text-[#0a2548] hover:text-[#0e8a44] transition-colors"
                      >
                        {COMPANY.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-white border border-slate-200 p-2 text-[#0e8a44] shrink-0">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        WhatsApp Business Chat
                      </p>
                      <a
                        href={getWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#0e8a44] hover:underline"
                      >
                        <span>Start WhatsApp Chat ({COMPANY.phoneDisplay})</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-white border border-slate-200 p-2 text-[#0b4f9c] shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Verified Facility Address
                      </p>
                      <p className="font-semibold text-[#0a2548]">
                        {COMPANY.legalName}
                      </p>
                      <p className="text-slate-600">{COMPANY.address.line1}</p>
                      <p className="text-slate-600">{COMPANY.address.line2}</p>
                      <a
                        href={COMPANY.maps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#0b4f9c] hover:underline"
                      >
                        <span>Open in Google Maps</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-white border border-slate-200 p-2 text-[#0b4f9c] shrink-0">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Operating Hours &amp; Coverage
                      </p>
                      <p className="text-slate-700 font-medium">
                        {COMPANY.businessHours}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {COMPANY.serviceRegion}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="h-4 w-4 text-[#0e8a44] shrink-0" />
                  <span>
                    MPCB Consented &amp; CPCB EPR Registered Facility
                  </span>
                </div>
              </div>

              {/* Google Maps Integration */}
              <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-100 shadow-xs">
                <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex items-center justify-between gap-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0a2548]">
                    Facility Location — Valivali, Dist. Thane
                  </span>
                  <a
                    href={COMPANY.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center px-2 text-xs font-semibold text-[#0b4f9c] hover:underline shrink-0"
                  >
                    Directions
                  </a>
                </div>
                <iframe
                  title="MK Traders Facility Location Map - Village Valivali, Survey No 80/2, Dist. Thane"
                  src={COMPANY.maps.embedUrl}
                  className="w-full h-72 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Working Enquiry & Pickup Form */}
            <div id="enquiry-form" className="lg:col-span-7 scroll-mt-24">
              <div id="quotation" className="scroll-mt-24">
                <EnquiryForm
                  defaultType="pickup_request"
                  sourcePage="/contact"
                  title="Submit a Pickup Request or Bulk Quotation"
                  subtitle="Complete the form below to log your corporate e-waste, ITAD, or copper/cable enquiry directly with our operations team."
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
