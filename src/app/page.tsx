import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Cable,
  CheckCircle2,
  Cpu,
  Factory,
  FileCheck2,
  GraduationCap,
  Landmark,
  Laptop,
  MapPin,
  MessageCircle,
  Phone,
  Recycle,
  Scale,
  Server,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { COMPANY, getWhatsAppUrl } from "@/lib/company";
import { ComplianceBadgeStrip } from "@/components/ComplianceBadgeStrip";
import { EnquiryForm } from "@/components/EnquiryForm";
import { FinalCtaSection } from "@/components/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Value Proposition & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-[#0e8a44]">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>
                  MPCB Consented Facility • CPCB EPR Registration Completed
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-[#0a2548] leading-[1.14]">
                Responsible E-Waste Recycling. Recovering Resources for a Better
                Future.
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                MK Traders provides compliant B2B e-waste recycling, corporate IT
                asset disposal (ITAD), and bulk copper &amp; aluminium cable
                processing from our authorized facility in Thane, Maharashtra.
                Built for procurement, EHS, and IT teams requiring transparent
                valuation and statutory documentation.
              </p>

              {/* Primary + Secondary + WhatsApp CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#quick-enquiry"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0e8a44] px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-[#0a6c35] transition-colors"
                >
                  <span>Request a Pickup</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Link
                  href="/contact#quotation"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#0b4f9c] bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-[#0b4f9c] hover:bg-sky-50 transition-colors"
                >
                  <span>Get a Quotation</span>
                </Link>
                <a
                  href={getWhatsAppUrl(
                    "Hello MK Traders, we would like to schedule a corporate e-waste pickup or request a quotation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-50 px-5 py-3.5 text-sm sm:text-base font-semibold text-[#0e8a44] hover:bg-emerald-100/80 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Direct Phone & Facility Facts */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
                <a
                  href={COMPANY.phoneHref}
                  className="inline-flex items-center gap-2 font-semibold text-[#0a2548] hover:text-[#0e8a44] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#0e8a44]" />
                  <span>Direct Desk: {COMPANY.phoneDisplay}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#0b4f9c]" />
                  <span>Valivali, Dist. Thane, Maharashtra</span>
                </span>
              </div>
            </div>

            {/* Right Industrial Facility Visual */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-lg">
                <div className="relative aspect-[16/11] w-full">
                  <Image
                    src="/images/hero-facility.jpg"
                    alt="MK Traders authorized e-waste recycling and sorting facility"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="bg-white border-t border-slate-200 p-5 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      E-Waste Consent
                    </p>
                    <p className="mt-0.5 font-display text-lg font-extrabold text-[#0a2548]">
                      400 MT/A
                    </p>
                    <p className="text-xs text-slate-600">
                      MPCB Authorized Capacity
                    </p>
                  </div>
                  <div className="border-l border-slate-200 pl-4">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Cable Processing
                    </p>
                    <p className="mt-0.5 font-display text-lg font-extrabold text-[#0e8a44]">
                      1,000 MT/A
                    </p>
                    <p className="text-xs text-slate-600">
                      Copper &amp; Aluminium Cables
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Statutory Strip */}
      <ComplianceBadgeStrip />

      {/* Core B2B Services Overview */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
              Core B2B Recycling Services
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a2548]">
              End-to-End Electronic &amp; Cable Resource Recovery
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Dedicated infrastructure for bulk corporate e-waste, retired IT
              infrastructure, and industrial copper or aluminium cable scrap—backed
              by statutory manifests and zero-liquid-discharge controls.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
            {/* Service 1: E-Waste Recycling */}
            <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow">
              <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                <Image
                  src="/images/ewaste-segregation.jpg"
                  alt="Scientific e-waste dismantling and segregation"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-[#0e8a44] mb-4">
                  <Recycle className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0a2548]">
                  E-Waste Recycling
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  Authorized collection, manual &amp; mechanical segregation, and
                  material recovery across ITEW, CEEW, LSEEW, EETW, TLSEW, MDW,
                  and LIW categories up to 400 MT/A.
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href="/e-waste-recycling"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e8a44] hover:text-[#0a6c35]"
                  >
                    <span>Explore E-Waste Services</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Service 2: IT Asset Disposal */}
            <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow">
              <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                <Image
                  src="/images/it-asset-disposal.jpg"
                  alt="Corporate IT asset disposal and server decommissioning"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-[#0b4f9c] mb-4">
                  <Laptop className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0a2548]">
                  IT Asset Disposal (ITAD)
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  Structured decommissioning and bulk procurement of corporate
                  desktops, laptops, enterprise servers, switches, UPS units,
                  and IT peripherals with serialized asset tracking.
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href="/it-asset-disposal"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b4f9c] hover:text-[#0a2548]"
                  >
                    <span>Explore ITAD Solutions</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Service 3: Copper & Cable Recycling */}
            <article className="group flex flex-col rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs hover:shadow-md transition-shadow">
              <div className="relative aspect-[16/10] w-full bg-slate-100 overflow-hidden">
                <Image
                  src="/images/copper-cable-recycling.jpg"
                  alt="Copper wire and insulated cable recycling facility"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              </div>
              <div className="flex-1 p-6 flex flex-col">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-[#0e8a44] mb-4">
                  <Cable className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0a2548]">
                  Copper &amp; Cable Recycling
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                  High-capacity mechanical peeling and separation (1000 MT/A) of
                  insulated copper wire scrap, PVC-sheathed cables, dry &amp;
                  jelly-filled copper cables, and aluminium cables.
                </p>
                <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href="/copper-cable-recycling"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0e8a44] hover:text-[#0a6c35]"
                  >
                    <span>Explore Cable Processing</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose MK Traders */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0b4f9c]">
              Why Corporate &amp; Industrial Buyers Choose Us
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a2548]">
              Built for Audit Readiness, Safety &amp; Fair Value Recovery
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: ShieldCheck,
                title: "MPCB Consent to Operate",
                desc: "Licensed under RED/S.S.I category by the Maharashtra Pollution Control Board (Order valid until 30/09/2031) for 400 MT/A e-waste and 1000 MT/A cable processing.",
              },
              {
                icon: FileCheck2,
                title: "CPCB EPR Registration Completed",
                desc: "Registered under the E-Waste (Management) Rules, 2022 so bulk consumers and producers fulfill statutory channelization requirements cleanly.",
              },
              {
                icon: Factory,
                title: "Engineered Pollution Controls",
                desc: "Equipped with Cyclone Scrubber air pollution control (10 m stack), 1.00 CMD Zero Liquid Discharge ETP, OCEMS monitoring, and CHWTSDF residue tie-up.",
              },
              {
                icon: Scale,
                title: "Calibrated Weighing & Fair Pricing",
                desc: "Material weights are recorded on calibrated industrial balances for complete commercial transparency on bulk e-waste and copper/aluminium cable lots.",
              },
              {
                icon: Truck,
                title: "Dedicated B2B Logistics",
                desc: "Scheduled pickups from corporate campuses, IT parks, warehouses, and plants across Thane, Navi Mumbai, Mumbai, Pune, and industrial corridors.",
              },
              {
                icon: CheckCircle2,
                title: "Form-2 & Audit Documentation",
                desc: "Clear material intake manifests, weight slips, and recycling confirmations designed to support Form-2 / Form-3 bulk consumer compliance records.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-[#0e8a44]">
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

      {/* Industries We Serve */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
                Sectors We Support
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a2548]">
                Industries We Serve
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Tailored e-waste collection, ITAD, and industrial cable scrap
                procurement for bulk generators across Maharashtra and India.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b4f9c] hover:text-[#0a2548] shrink-0"
            >
              <span>View All Industry Solutions</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                icon: Cpu,
                name: "IT & Software Companies",
                items: "Laptops, workstations, monitors, docking stations, networking gear",
              },
              {
                icon: Building2,
                name: "Corporate Offices & Parks",
                items: "Office IT refresh lots, printers, UPS units, cabling & peripherals",
              },
              {
                icon: Factory,
                name: "Manufacturing & Industrial Plants",
                items: "Control panels, armoured copper/aluminium cables, PLC & electrical scrap",
              },
              {
                icon: Server,
                name: "Data Centres & Telecom",
                items: "Blade servers, rack infrastructure, switches, jelly-filled & power cables",
              },
              {
                icon: GraduationCap,
                name: "Educational Institutions",
                items: "Computer lab systems, projectors, lab instruments, campus electricals",
              },
              {
                icon: Landmark,
                name: "Commercial & BFSI Organisations",
                items: "Branch IT hardware, ATMs/kiosks, back-office systems & compliant disposal",
              },
            ].map((sector) => {
              const Icon = sector.icon;
              return (
                <Link
                  key={sector.name}
                  href="/industries"
                  className="group rounded-xl border border-slate-200 bg-slate-50/60 p-6 hover:bg-white hover:border-[#0e8a44]/50 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-white border border-slate-200 p-2.5 text-[#0b4f9c] group-hover:text-[#0e8a44] transition-colors">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0a2548]">
                      {sector.name}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {sector.items}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* MPCB & CPCB EPR Compliance Spotlight */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 lg:p-12 shadow-xs">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-[#0e8a44]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>Verified Statutory Compliance</span>
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
                  MPCB Consent to Operate &amp; CPCB EPR Registration Completed
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  MK Traders operates from Village Valivali, Survey No. 80/2,
                  Dist. Thane under Maharashtra Pollution Control Board (MPCB)
                  Consent to Operate under the Water Act, Air Act, and Hazardous
                  &amp; Other Wastes Rules. Both MPCB Consent and CPCB Extended
                  Producer Responsibility (EPR) registration are completed.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-sm">
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      MPCB Consent Order UAN
                    </p>
                    <p className="mt-1 font-mono text-xs sm:text-sm font-bold text-[#0a2548]">
                      {COMPANY.compliance.mpcb.uanNo}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Issued {COMPANY.compliance.mpcb.issueDate} • Valid up to{" "}
                      {COMPANY.compliance.mpcb.validUpto}
                    </p>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      CPCB EPR Registration
                    </p>
                    <p className="mt-1 font-display text-sm font-bold text-[#0e8a44]">
                      Status: Completed
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      E-Waste (Management) Rules, 2022 compliant
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-3 bg-slate-50 rounded-xl border border-slate-200 p-6">
                <h3 className="font-display text-lg font-bold text-[#0a2548]">
                  Inspect Original Consent Certificate
                </h3>
                <p className="text-sm text-slate-600">
                  Procurement and EHS teams can view or download our complete
                  10-page MPCB Consent to Operate PDF directly for vendor
                  onboarding.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row lg:flex-col gap-2.5">
                  <Link
                    href="/compliance"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0b4f9c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0a2548] transition-colors"
                  >
                    <FileCheck2 className="h-4 w-4" />
                    <span>View Certificate &amp; Compliance Details</span>
                  </Link>
                  <a
                    href={COMPANY.compliance.mpcb.pdfPath}
                    download={COMPANY.compliance.mpcb.pdfFilename}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors"
                  >
                    <span>Download MPCB Consent PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Recycling Process */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
              Simple B2B Workflow
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0a2548]">
              From Enquiry to Certified Recycling in 4 Steps
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Submit Enquiry or Asset List",
                desc: "Share your approximate quantity, material category, and pickup city via our form or WhatsApp.",
              },
              {
                step: "02",
                title: "Commercial Quote & Plan",
                desc: "Receive competitive B2B purchase pricing or recycling terms along with MPCB/EPR credentials.",
              },
              {
                step: "03",
                title: "Scheduled Pickup & Weighing",
                desc: "Dedicated transport arrives on schedule; materials are weighed transparently with manifest tracking.",
              },
              {
                step: "04",
                title: "Processing & Documentation",
                desc: "Scientific dismantling, copper/metal recovery, and statutory Form-2 / recycling confirmation issued.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/70 p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0a2548] font-display text-sm font-extrabold text-white">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0a2548]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion Lead Capture Section */}
      <section
        id="quick-enquiry"
        className="py-16 sm:py-20 bg-slate-50 border-t border-slate-200 scroll-mt-24"
      >
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0e8a44]">
                  Fast B2B Lead Desk
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#0a2548]">
                  Schedule a Corporate Pickup or Request Bulk Scrap Rates
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  Whether you are clearing retired IT inventory, decommissioning a
                  server room, or selling bulk insulated copper and aluminium
                  cables, submit your lot details for a prompt commercial response.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#0e8a44] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Call / WhatsApp Direct
                    </p>
                    <a
                      href={COMPANY.phoneHref}
                      className="text-base font-bold text-[#0a2548] hover:text-[#0e8a44]"
                    >
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#0b4f9c] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Authorized Processing Facility
                    </p>
                    <p className="text-sm font-medium text-slate-800">
                      {COMPANY.address.full}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={getWhatsAppUrl(
                      "Hello MK Traders, we want to share our e-waste / cable scrap details for pickup and quotation."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0e8a44] px-4 py-3 text-sm font-semibold text-white hover:bg-[#0a6c35] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Message Us on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm
                defaultType="pickup_request"
                sourcePage="/"
                compact
              />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
