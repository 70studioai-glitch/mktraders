import type { Metadata } from "next";
import Link from "next/link";
import {
  Cpu,
  Building2,
  Factory,
  Server,
  GraduationCap,
  Landmark,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "MK Traders serves IT companies, corporate offices, manufacturing plants, data centres, educational institutions, and commercial organisations with compliant e-waste and cable recycling.",
};

const SECTORS = [
  {
    icon: Cpu,
    title: "IT & Software Companies",
    summary:
      "Fast-moving technology campuses undergo frequent hardware refresh cycles and generate high volumes of end-of-life laptops, workstations, monitors, and networking peripherals.",
    materials: [
      "Employee laptops, desktops & docking stations",
      "Monitors, keyboards, conferencing & AV hardware",
      "Office switches, routers & cabling lots",
    ],
    complianceNote:
      "Supports annual Form-2 bulk consumer logs and internal IT asset write-off documentation.",
  },
  {
    icon: Building2,
    title: "Corporate Offices & Business Parks",
    summary:
      "Multi-floor corporate headquarters and facility management teams rely on punctual, non-disruptive pickups during office relocations, fit-outs, and infrastructure upgrades.",
    materials: [
      "Printers, copiers, scanners & telecom systems",
      "UPS units, batteries & structured copper cabling",
      "Mixed office electrical & electronic scrap",
    ],
    complianceNote:
      "Scheduled weekend or off-hour pickups across Mumbai, Navi Mumbai, Thane, and Pune.",
  },
  {
    icon: Factory,
    title: "Manufacturing & Industrial Plants",
    summary:
      "Industrial units and EPC contractors generate both electronic control waste and substantial quantities of insulated copper and aluminium power cables.",
    materials: [
      "Armoured & PVC insulated copper / aluminium cables",
      "Electrical switchgear, motors, PLCs & test gear",
      "Industrial power tools & control panels",
    ],
    complianceNote:
      "High-capacity 1,000 MT/A cable processing consent ensures compliant industrial scrap clearance.",
  },
  {
    icon: Server,
    title: "Data Centres & Telecom Operators",
    summary:
      "High-density data facilities and telecom infrastructure upgrades require secure handling of heavy racks, servers, power distribution units, and jelly-filled cables.",
    materials: [
      "Rack servers, storage arrays & blade chassis",
      "Druid jelly-filled copper telecom cables",
      "Core networking switches, PDUs & cooling controls",
    ],
    complianceNote:
      "Dedicated transport and physical media/board dismantling with full intake traceability.",
  },
  {
    icon: GraduationCap,
    title: "Educational Institutions & Universities",
    summary:
      "Colleges, schools, and research labs periodically upgrade computer laboratories, smart-classroom hardware, and electronic testing equipment.",
    materials: [
      "Computer lab desktops, monitors & projectors",
      "Laboratory electronic instruments (LIW 1 & 2)",
      "Campus electrical & networking infrastructure",
    ],
    complianceNote:
      "Clear inventory logs and statutory disposal certificates for institutional audit committees.",
  },
  {
    icon: Landmark,
    title: "Commercial, Healthcare & BFSI Organisations",
    summary:
      "Banks, retail chains, logistics hubs, and commercial healthcare facilities require compliant disposal of branch electronics and non-radioactive diagnostic hardware.",
    materials: [
      "POS terminals, kiosks, branch PCs & servers",
      "Non-radioactive medical & diagnostic devices (MDW 1–10)",
      "Branch UPS, security hardware & cabling",
    ],
    complianceNote:
      "Handled strictly in line with MPCB Consent terms (non-radioactive WEEE only).",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Bulk Consumer & Industrial Sectors"
        title="Industries We Serve"
        description="Dedicated e-waste recycling, IT asset disposal, and copper & cable scrap solutions tailored to bulk generators across Maharashtra and India."
        breadcrumbLabel="Industries We Serve"
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <article
                  key={sector.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-7 flex flex-col justify-between hover:bg-white hover:shadow-sm transition-all"
                >
                  <div>
                    <div className="flex items-center gap-3.5">
                      <div className="rounded-xl bg-white border border-slate-200 p-3 text-[#0b4f9c]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="font-display text-xl font-bold text-[#0a2548]">
                        {sector.title}
                      </h2>
                    </div>

                    <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                      {sector.summary}
                    </p>

                    <div className="mt-5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                        Typical Material Streams
                      </p>
                      <ul className="space-y-2">
                        {sector.materials.map((mat) => (
                          <li
                            key={mat}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="h-4 w-4 text-[#0e8a44] mt-0.5 shrink-0" />
                            <span>{mat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      {sector.complianceNote}
                    </p>
                    <Link
                      href="/contact#enquiry-form"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0e8a44] hover:text-[#0a6c35] shrink-0"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
