import type { Metadata } from "next";
import {
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
  Download,
  Building2,
  Droplets,
  Wind,
  Scale,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { PdfCertificateViewer } from "@/components/PdfCertificateViewer";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Compliance & Certifications",
  description:
    "View and download MK Traders' original MPCB Consent to Operate certificate. MPCB Consent and CPCB EPR registration are completed under E-Waste (Management) Rules, 2022.",
};

export default function CompliancePage() {
  const { mpcb } = COMPANY.compliance;

  return (
    <>
      <PageHeader
        eyebrow="Regulatory & Environmental Compliance"
        title="Compliance & Certifications"
        description="Complete transparency for corporate EHS, legal, and procurement teams. View and download our original Maharashtra Pollution Control Board (MPCB) Consent to Operate order and review our CPCB EPR status."
        breadcrumbLabel="Compliance & Certifications"
        primaryCtaLabel="Request Vendor Onboarding Docs"
      />

      {/* Verified Status Cards */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* MPCB Card */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-7 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#0e8a44] p-2.5 text-white">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
                      Maharashtra Pollution Control Board
                    </p>
                    <h2 className="font-display text-xl font-bold text-[#0a2548]">
                      MPCB Consent to Operate — Active
                    </h2>
                  </div>
                </div>
                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-[#0e8a44]">
                  Valid to {mpcb.validUpto}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2">
                <div className="rounded-lg bg-white border border-slate-200 p-3">
                  <dt className="text-xs text-slate-500">Consent Order No.</dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-[#0a2548] break-all">
                    {mpcb.consentOrderNo}
                  </dd>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 p-3">
                  <dt className="text-xs text-slate-500">Date of Issue &amp; Category</dt>
                  <dd className="mt-0.5 font-semibold text-[#0a2548]">
                    {mpcb.issueDate} • {mpcb.category}
                  </dd>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 p-3">
                  <dt className="text-xs text-slate-500">Industry ID &amp; Regional Office</dt>
                  <dd className="mt-0.5 font-semibold text-[#0a2548]">
                    ID: {mpcb.industryId} ({mpcb.regionalOffice})
                  </dd>
                </div>
                <div className="rounded-lg bg-white border border-slate-200 p-3">
                  <dt className="text-xs text-slate-500">Authorized Facility</dt>
                  <dd className="mt-0.5 font-semibold text-[#0a2548]">
                    {COMPANY.address.full}
                  </dd>
                </div>
              </dl>
            </div>

            {/* CPCB EPR Card */}
            <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-7 flex flex-col justify-between space-y-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#0b4f9c] p-2.5 text-white">
                      <FileCheck2 className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#0b4f9c]">
                        Central Pollution Control Board
                      </p>
                      <h2 className="font-display text-xl font-bold text-[#0a2548]">
                        CPCB EPR Registration — Completed
                      </h2>
                    </div>
                  </div>
                  <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-[#0b4f9c]">
                    Completed
                  </span>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed">
                  {COMPANY.compliance.cpcbEprNote} Both MPCB Consent to Operate
                  and CPCB EPR registration are completed, enabling producers,
                  importers, brand owners, and bulk consumers to channelize
                  end-of-life electronics responsibly.
                </p>

                <ul className="space-y-2 text-sm text-slate-700">
                  {[
                    "Compliant with E-Waste (Management) Rules, 2022 and amendments",
                    "Supports bulk consumer Form-2 record keeping and annual Form-3 traceability",
                    "Annual & quarterly e-waste processing returns maintained on statutory portal",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#0b4f9c] mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={mpcb.pdfPath}
                  download={mpcb.pdfFilename}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0b4f9c] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0a2548] transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Download MPCB Consent PDF</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Consented Quantities & Environmental Controls Table */}
      <section className="py-14 bg-slate-50 border-b border-slate-200">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0a2548]">
              Authorized Capacities &amp; Pollution Control Conditions
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Verified directly from Consent Order No. {mpcb.consentOrderNo}{" "}
              (Ref CTE: {mpcb.cteRef}).
            </p>
          </div>

          {/* Mobile Stacked Cards (avoids horizontal table clipping at 375px-390px) */}
          <div className="grid grid-cols-1 gap-3.5 md:hidden">
            {[
              {
                sr: "1",
                activity: `Recycling of E-Waste (${mpcb.ewasteScope})`,
                qty: "400 MT/A",
              },
              {
                sr: "2",
                activity: mpcb.cableScope,
                qty: "1000 MT/A",
              },
              {
                sr: "3",
                activity: "Non-Hazardous Plastic Scrap Recycling",
                qty: "50 MT/A",
              },
            ].map((row) => (
              <div
                key={row.sr}
                className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                    Sr. {row.sr}
                  </span>
                  <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-xs font-extrabold text-[#0e8a44]">
                    Max: {row.qty}
                  </span>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {row.activity}
                </p>
              </div>
            ))}
          </div>

          {/* Desktop/Tablet Table */}
          <div className="hidden md:block overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#0a2548] text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-5 py-3.5">Sr.</th>
                  <th className="px-5 py-3.5">Authorized Activity / Product</th>
                  <th className="px-5 py-3.5">Maximum Quantity</th>
                  <th className="px-5 py-3.5">UOM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="px-5 py-4 font-semibold">1</td>
                  <td className="px-5 py-4">
                    Recycling of E-Waste ({mpcb.ewasteScope})
                  </td>
                  <td className="px-5 py-4 font-bold text-[#0a2548]">400</td>
                  <td className="px-5 py-4">MT/A</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold">2</td>
                  <td className="px-5 py-4">{mpcb.cableScope}</td>
                  <td className="px-5 py-4 font-bold text-[#0a2548]">1000</td>
                  <td className="px-5 py-4">MT/A</td>
                </tr>
                <tr>
                  <td className="px-5 py-4 font-semibold">3</td>
                  <td className="px-5 py-4">
                    Non-Hazardous Plastic Scrap Recycling
                  </td>
                  <td className="px-5 py-4 font-bold text-[#0a2548]">50</td>
                  <td className="px-5 py-4">MT/A</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Droplets,
                title: "Zero Liquid Discharge (ZLD)",
                desc: mpcb.zldSystem,
              },
              {
                icon: Wind,
                title: "Air Pollution Control",
                desc: mpcb.airPollutionControl,
              },
              {
                icon: Building2,
                title: "Hazardous Residue Disposal",
                desc: mpcb.hazardousDisposal,
              },
              {
                icon: Scale,
                title: "Weighing & Manifesting",
                desc: "Calibrated balances for segregated waste tracking and dedicated permitted WEEE transport vehicles.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <Icon className="h-5 w-5 text-[#0e8a44]" />
                  <h3 className="mt-3 font-display text-base font-bold text-[#0a2548]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Original PDF Certificate Viewer */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="mb-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
              Document Verification
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
              Original MPCB Consent to Operate Certificate
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Inspect all 10 pages of the digitally signed MPCB Consent Order
              inline below or download the PDF copy for your compliance records.
            </p>
          </div>

          <PdfCertificateViewer />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
