import Link from "next/link";
import { ShieldCheck, FileCheck2, ArrowRight } from "lucide-react";
import { COMPANY } from "@/lib/company";

export function ComplianceBadgeStrip() {
  return (
    <section className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-center">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-emerald-100 p-2 text-[#0e8a44] shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                MPCB Consent to Operate
              </p>
              <p className="text-sm font-bold text-[#0a2548]">
                Valid up to {COMPANY.compliance.mpcb.validUpto}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-sky-100 p-2 text-[#0b4f9c] shrink-0">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                CPCB EPR Registration
              </p>
              <p className="text-sm font-bold text-[#0a2548]">
                Completed (E-Waste Rules, 2022)
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-emerald-100 p-2 text-[#0e8a44] shrink-0">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Consented Capacity
              </p>
              <p className="text-sm font-bold text-[#0a2548]">
                400 MT/A E-Waste • 1000 MT/A Cable
              </p>
            </div>
          </div>

          <div className="flex md:justify-end">
            <Link
              href="/compliance"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0a2548] hover:border-[#0e8a44] hover:text-[#0e8a44] transition-colors"
            >
              <span>View MPCB Certificate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
