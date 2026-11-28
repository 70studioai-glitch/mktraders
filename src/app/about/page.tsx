import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ShieldCheck,
  Target,
  Eye,
  Recycle,
  Factory,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/lib/company";
import { PageHeader } from "@/components/PageHeader";
import { ComplianceBadgeStrip } from "@/components/ComplianceBadgeStrip";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MK Traders E-Waste, our MPCB-consented and CPCB EPR-registered facility in Thane, Maharashtra, our mission, vision, and commitment to scientific resource recovery.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About MK Traders"
        title="Authorized E-Waste Recycling & Resource Recovery in Maharashtra"
        description="Operating from Village Valivali, Dist. Thane, MK Traders partners with corporate offices, IT enterprises, and industrial facilities to divert hazardous electronics from landfills and recover high-purity copper, aluminium, ferrous metals, and recyclable plastics."
        breadcrumbLabel="About Us"
      />

      <ComplianceBadgeStrip />

      {/* Company Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
                Who We Are
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
                A Compliance-First B2B Recycling Partner
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {COMPANY.legalName} ({COMPANY.fullBrandName}) is an authorized
                e-waste recycling and copper/aluminium cable processing enterprise
                located at {COMPANY.address.full}. Our operations are governed by
                strict environmental norms under the Maharashtra Pollution Control
                Board (MPCB) and the Central Pollution Control Board (CPCB)
                E-Waste (Management) Rules, 2022.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Organizations face growing responsibility to dispose of retired
                IT assets, electrical switchgear, and insulated cable scrap
                without exposing themselves to environmental or audit risks. We
                bridge that gap with dedicated collection logistics, controlled
                dismantling infrastructure, calibrated weighing, and complete
                statutory record-keeping.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    E-Waste Authorization
                  </p>
                  <p className="mt-1 font-display text-xl font-extrabold text-[#0a2548]">
                    400 MT/Annum
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    ITEW, CEEW, LSEEW, EETW, TLSEW, MDW &amp; LIW
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Cable Processing
                  </p>
                  <p className="mt-1 font-display text-xl font-extrabold text-[#0e8a44]">
                    1,000 MT/Annum
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Insulated Copper, Jelly-Filled &amp; Aluminium Cables
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/11] w-full rounded-2xl overflow-hidden border border-slate-200 shadow-md">
                <Image
                  src="/images/ewaste-segregation.jpg"
                  alt="MK Traders scientific e-waste dismantling and sorting team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-[#0e8a44]">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[#0a2548]">
                Our Mission
              </h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                To deliver safe, transparent, and regulator-compliant e-waste and
                cable recycling services for Indian businesses—ensuring hazardous
                fractions never enter informal dumping channels while maximizing
                clean metal and material recovery.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-sky-50 text-[#0b4f9c]">
                <Eye className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[#0a2548]">
                Our Vision
              </h3>
              <p className="mt-3 text-slate-600 leading-relaxed">
                To build a circular industrial resource ecosystem across
                Maharashtra and India where end-of-life electronics, IT assets,
                and cables are systematically recovered as secondary raw materials
                for a cleaner future.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Environmental & Operational Safeguards */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0b4f9c]">
              Facility Safeguards
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
              Commitment to Environmental &amp; Worker Safety
            </h2>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Every stage of material handling at our Thane facility follows the
              pollution control and storage standards specified in our MPCB
              Consent to Operate.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Factory,
                title: "Air & Effluent Controls",
                points: [
                  "Cyclone Scrubber (10.00 m stack S-1) on dismantling workstations",
                  "1.00 CMD Effluent Treatment Plant achieving 100% Zero Liquid Discharge",
                  "OCEMS online emission monitoring & annual NABL Dioxin/Furan testing",
                ],
              },
              {
                icon: ShieldCheck,
                title: "Secure Storage & Segregation",
                points: [
                  "Impermeable flooring with sealed drainage for disassembled parts",
                  "Weatherproof covered bays & clear hazardous component labelling",
                  "Dedicated storage protocols for batteries & capacitor components",
                ],
              },
              {
                icon: Recycle,
                title: "Traceable Downstream Channelization",
                points: [
                  "Calibrated weighing balances for inward and outward material logs",
                  "Process residue routed exclusively to authorized CHWTSDF",
                  "Annual & quarterly statutory returns under E-Waste Rules, 2022",
                ],
              },
            ].map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white border border-slate-200 text-[#0e8a44]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0a2548]">
                    {block.title}
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {block.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-sm text-slate-600"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#0e8a44] mt-0.5 shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-10">
            <Link
              href="/compliance"
              className="inline-flex items-center gap-2 rounded-lg border border-[#0b4f9c] px-5 py-3 text-sm font-semibold text-[#0b4f9c] hover:bg-sky-50 transition-colors"
            >
              <span>Inspect Original MPCB Consent Certificate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
