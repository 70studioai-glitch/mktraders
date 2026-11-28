import type { Metadata } from "next";
import Image from "next/image";
import {
  Cable,
  Factory,
  Scale,
  Recycle,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Copper & Cable Recycling",
  description:
    "MPCB consented (1000 MT/A) peeling and recycling of insulated copper wire scrap, PVC copper cables, druid jelly-filled copper cables, and aluminium cables in Thane, Maharashtra.",
};

export default function CopperCableRecyclingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Authorized Capacity: 1,000 MT/A"
        title="Copper Wire, Insulated & Aluminium Cable Recycling"
        description="High-capacity mechanical peeling and metal separation for industrial copper wire scrap, PVC-sheathed cables, dry & jelly-filled telecom cables, and aluminium power cables."
        breadcrumbLabel="Copper & Cable Recycling"
        primaryCtaLabel="Get Cable Scrap Quote"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
                Mechanical Recovery — Zero Open Burning
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
                High-Yield Copper &amp; Aluminium Recovery for Industrial Scrap
                Generators
              </h2>
              <p className="text-slate-600 leading-relaxed">
                MK Traders holds specific MPCB Consent to Operate authorization
                for <strong>1,000 MT/Annum</strong> of cable peeling and
                processing. Instead of hazardous open burning of PVC insulation,
                we use clean mechanical peeling and separation to recover bright
                copper, aluminium conductors, and recyclable polymer sheathing.
              </p>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <strong className="text-[#0a2548]">
                  Consented Material Scope:
                </strong>{" "}
                {COMPANY.compliance.mpcb.cableScope}.
              </div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {[
                  "Competitive bulk purchase rates linked to transparent metal recovery",
                  "Calibrated industrial weighing at site or at our Thane facility",
                  "PVC & polymer sheathing routed for compliant plastic recycling (50 MT/A)",
                  "Ideal for EPC contractors, power utilities, telecom & factory shutdowns",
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
                  src="/images/copper-cable-recycling.jpg"
                  alt="Copper wire coils, insulated copper cables, and aluminium cables ready for processing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Cable Streams */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Cable,
                title: "Insulated Copper Wire Scrap",
                desc: "Single-core, multi-core, building wiring, harnesses, and control panel copper wires.",
              },
              {
                icon: Factory,
                title: "PVC-Sheathed Power Cables",
                desc: "Industrial LT/HT PVC insulated copper cables and factory off-cuts or obsolete reels.",
              },
              {
                icon: Recycle,
                title: "Druid Jelly-Filled Cables",
                desc: "Telecom jelly-filled underground copper cables processed safely with containment controls.",
              },
              {
                icon: Scale,
                title: "Aluminium Cable Scrap",
                desc: "Armoured and unarmoured aluminium power distribution cables and overhead conductors.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#0e8a44]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0a2548]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Bulk Cable Quote Form */}
      <section className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#0a2548]">
            <ShieldCheck className="h-4 w-4 text-[#0e8a44]" />
            <span>
              MPCB Authorized Cable Peeling &amp; Processing — 1,000 MT/Annum
            </span>
          </div>
          <EnquiryForm
            defaultType="copper_cable"
            defaultMaterial="Insulated Copper Wire & PVC Cables"
            sourcePage="/copper-cable-recycling"
            title="Request a Bulk Copper & Cable Scrap Quotation"
            subtitle="Tell us the cable type, approximate tonnage, and site location for prompt commercial valuation and pickup scheduling."
          />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
