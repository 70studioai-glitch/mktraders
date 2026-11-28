import type { Metadata } from "next";
import Image from "next/image";
import {
  Laptop,
  Server,
  HardDrive,
  Network,
  ClipboardCheck,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "IT Asset Disposal (ITAD)",
  description:
    "Corporate IT Asset Disposal (ITAD) services for desktops, laptops, servers, networking gear, and IT peripherals in Thane, Navi Mumbai, Mumbai, and across India.",
};

export default function ItAssetDisposalPage() {
  return (
    <>
      <PageHeader
        eyebrow="Corporate ITAD & Hardware Buyback"
        title="Secure Corporate IT Asset Disposal (ITAD)"
        description="Structured decommissioning, bulk valuation, and MPCB-authorized recycling for retired desktops, laptops, enterprise servers, networking racks, and IT peripherals."
        breadcrumbLabel="IT Asset Disposal"
        primaryCtaLabel="Request ITAD Valuation"
      />

      {/* ITAD Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0b4f9c]">
                Enterprise Decommissioning
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
                Streamlined Disposal for Office Refreshes &amp; Data Centre
                Upgrades
              </h2>
              <p className="text-slate-600 leading-relaxed">
                When corporate IT fleets reach end-of-life, IT and procurement
                teams need reliable clearance without storage bottlenecks or
                audit gaps. MK Traders manages bulk hardware pickups directly
                from offices, IT parks, and server rooms with itemized asset
                logs and compliant downstream processing.
              </p>
              <ul className="space-y-3 text-sm text-slate-700">
                {[
                  "Bulk quotations for working, obsolete, and non-functional IT lots",
                  "Serialized inventory check-in and calibrated weight verification",
                  "Physical destruction / dismantling of storage media & boards on request",
                  "MPCB Consented & CPCB EPR Registered disposal traceability",
                ].map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#0e8a44] mt-0.5 shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <Image
                  src="/images/it-asset-disposal.jpg"
                  alt="Corporate servers, laptops, and IT hardware prepared for disposal"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Accepted IT Hardware */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Laptop,
                title: "Laptops & Desktops",
                items: "Corporate notebooks, workstations, thin clients, LCD/LED monitors, docking stations.",
              },
              {
                icon: Server,
                title: "Enterprise Servers & Racks",
                items: "Rackmount & blade servers, storage arrays, server cabinets, PDUs, rack UPS units.",
              },
              {
                icon: Network,
                title: "Networking Equipment",
                items: "Core/access switches, routers, firewalls, patch panels, modems, access points.",
              },
              {
                icon: HardDrive,
                title: "IT Peripherals & Office Gear",
                items: "Enterprise printers, MFPs, scanners, projectors, conference AV systems, cabling.",
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#0b4f9c]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0a2548]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {card.items}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ITAD Documentation & Form */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="rounded-xl bg-sky-50 p-3 text-[#0b4f9c] shrink-0">
              <ClipboardCheck className="h-7 w-7" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#0a2548]">
                Procurement &amp; Audit-Ready ITAD Handover
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Every corporate ITAD consignment is accompanied by itemized
                intake documentation, gross/net weight records, and statutory
                recycling confirmation to support internal fixed-asset write-off
                and Form-2 filings.
              </p>
            </div>
          </div>

          <EnquiryForm
            defaultType="itad"
            defaultMaterial="IT Hardware (Laptops, Desktops, Servers)"
            sourcePage="/it-asset-disposal"
            title="Submit Your Corporate IT Asset List"
            subtitle="Share your hardware quantities and pickup location for a fast ITAD valuation or scheduled decommissioning."
          />

          <div className="flex items-center gap-2 text-xs text-slate-600">
            <ShieldCheck className="h-4 w-4 text-[#0e8a44] shrink-0" />
            <span>
              Processed under MPCB Consent Order UAN{" "}
              {COMPANY_REF_HINT}
            </span>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}

const COMPANY_REF_HINT = "MPCB-CONSENT-0000293127 (Valid up to 30/09/2031)";
