import type { Metadata } from "next";
import Image from "next/image";
import {
  Recycle,
  Truck,
  Layers,
  Cpu,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "E-Waste Recycling Services",
  description:
    "MPCB consented (400 MT/A) & CPCB EPR registered e-waste collection, segregation, dismantling, and resource recovery services for corporate and industrial clients.",
};

export default function EWasteRecyclingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Authorized Capacity: 400 MT/A"
        title="Scientific E-Waste Recycling & Resource Recovery"
        description="Compliant collection, dismantling, segregation, and secondary material recovery across IT, telecom, consumer, lighting, medical, and industrial electronic waste streams."
        breadcrumbLabel="E-Waste Recycling"
      />

      {/* Process Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
                Authorized WEEE Processing
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
                Controlled Dismantling Without Environmental Risk
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Informal scrap burning or unscientific acid stripping exposes
                organizations to heavy regulatory liability and releases toxic
                substances. At MK Traders, e-waste is processed inside our
                MPCB-consented facility under controlled exhaust extraction,
                impermeable containment, and documented material routing.
              </p>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-slate-800">
                <strong className="text-[#0a2548]">MPCB Consent Scope:</strong>{" "}
                {COMPANY.compliance.mpcb.ewasteScope} — up to{" "}
                <strong>{COMPANY.compliance.mpcb.ewasteCapacity}</strong>.
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <Image
                  src="/images/ewaste-segregation.jpg"
                  alt="Controlled e-waste dismantling and component segregation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* 4 Operational Stages */}
          <div className="mt-16">
            <h3 className="font-display text-2xl font-bold text-[#0a2548]">
              Our 4-Stage Recycling Workflow
            </h3>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: Truck,
                  title: "1. Compliant Collection",
                  desc: "Dedicated, permitted vehicles transport WEEE safely without spillage from your corporate site or warehouse to Valivali, Thane.",
                },
                {
                  icon: Layers,
                  title: "2. Weighing & Segregation",
                  desc: "Intake weights are logged on calibrated balances and sorted by equipment category, hazardous components, and battery types.",
                },
                {
                  icon: Cpu,
                  title: "3. Safe Dismantling",
                  desc: "Trained technicians dismantle assemblies on ventilated benches equipped with Cyclone Scrubber dust and particulate extraction.",
                },
                {
                  icon: Recycle,
                  title: "4. Resource Recovery",
                  desc: "Clean recovery of ferrous metals, aluminium, copper, printed circuit boards, and recyclable plastics (50 MT/A); residues go to CHWTSDF.",
                },
              ].map((stage) => {
                const Icon = stage.icon;
                return (
                  <div
                    key={stage.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-6"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#0e8a44]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 font-display text-lg font-bold text-[#0a2548]">
                      {stage.title}
                    </h4>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Consented Categories */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
            E-Waste Categories Covered Under MPCB Consent
          </h2>
          <p className="mt-2 text-slate-600 max-w-3xl">
            Our Consent to Operate covers all major Schedule-I electronic waste
            equipment groups under the E-Waste (Management) Rules:
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                code: "ITEW 1 to 27",
                title: "IT & Telecommunication Equipment",
                examples:
                  "Desktops, laptops, servers, routers, switches, printers, scanners, UPS, telephones, POS terminals.",
              },
              {
                code: "CEEW 1 to 19",
                title: "Consumer Electrical & Electronics",
                examples:
                  "Display units, monitors, audio/video systems, office appliances, and commercial electronic hardware.",
              },
              {
                code: "LSEEW 1 to 34",
                title: "Large & Small Electrical Equipment",
                examples:
                  "Commercial cooling units, electrical control panels, motors, power supplies, and industrial assemblies.",
              },
              {
                code: "EETW 1 to 8",
                title: "Electrical & Electronic Tools",
                examples:
                  "Industrial power tools, drills, testing instruments, soldering equipment, and workshop tools.",
              },
              {
                code: "TLSEW 1 to 6",
                title: "Toys, Leisure & Sports Electronics",
                examples:
                  "Electronic consoles, training simulators, and commercial electronic equipment.",
              },
              {
                code: "MDW 1–10 & LIW 1–2",
                title: "Medical Devices & Lab Instruments",
                examples:
                  "Non-radioactive diagnostic hardware, monitoring consoles, and laboratory electronic instruments.",
              },
            ].map((cat) => (
              <div
                key={cat.code}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <span className="inline-block rounded-md bg-sky-50 px-2.5 py-1 font-mono text-xs font-bold text-[#0b4f9c]">
                  {cat.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#0a2548]">
                  {cat.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {cat.examples}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pickup Enquiry Form */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="mb-8 flex items-center gap-3">
            <ShieldCheck className="h-6 w-6 text-[#0e8a44]" />
            <p className="text-sm font-medium text-slate-700">
              All pickups include calibrated weight documentation and Form-2
              compliance support.
            </p>
          </div>
          <EnquiryForm
            defaultType="pickup_request"
            defaultMaterial="Mixed Corporate E-Waste"
            sourcePage="/e-waste-recycling"
            title="Schedule an E-Waste Pickup"
            subtitle="Provide your company details and approximate e-waste volume for a compliant pickup schedule and quotation."
          />
          <div className="mt-6 flex flex-wrap gap-4 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0e8a44]" />
              Non-radioactive WEEE accepted per MPCB guidelines
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-[#0e8a44]" />
              Zero landfill policy for recyclable fractions
            </span>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
