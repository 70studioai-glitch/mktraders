"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  FileText,
  Layers,
} from "lucide-react";
import { COMPANY } from "@/lib/company";

const TOTAL_PAGES = 10;
const PAGE_NUMBERS = Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1);

export function PdfCertificateViewer() {
  const [viewMode, setViewMode] = useState<"pages" | "pdf">("pages");
  const [currentPage, setCurrentPage] = useState(1);
  const { pdfPath, pdfFilename } = COMPANY.compliance.mpcb;

  const pageSrc = `/certificates/pages/page-${String(currentPage).padStart(2, "0")}.png`;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-emerald-100 p-2 text-[#0e8a44] shrink-0">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-base font-bold text-[#0a2548]">
              MPCB Consent to Operate — Original Certificate ({TOTAL_PAGES} Pages)
            </h3>
            <p className="text-xs text-slate-600 break-all">
              Order No: {COMPANY.compliance.mpcb.consentOrderNo}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === "pages" ? "pdf" : "pages"))
            }
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <Layers className="h-3.5 w-3.5" />
            <span>
              {viewMode === "pages" ? "Browser PDF Plugin" : "Document Reader"}
            </span>
          </button>

          <a
            href={pdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open PDF</span>
          </a>

          <a
            href={pdfPath}
            download={pdfFilename}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0e8a44] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0a6c35] transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {viewMode === "pages" ? (
        <div className="bg-slate-100 p-3 sm:p-6 space-y-4">
          {/* Page Navigation Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3.5 py-3">
            <div className="flex items-center justify-between sm:justify-start gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>
              <span className="text-xs font-semibold text-[#0a2548] px-2">
                Page {currentPage} of {TOTAL_PAGES}
              </span>
              <button
                type="button"
                disabled={currentPage >= TOTAL_PAGES}
                onClick={() =>
                  setCurrentPage((p) => Math.min(TOTAL_PAGES, p + 1))
                }
                className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-5 sm:flex sm:flex-wrap items-center gap-1.5">
              {PAGE_NUMBERS.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCurrentPage(num)}
                  className={`h-10 sm:h-9 sm:w-9 rounded-lg text-xs font-semibold transition-colors ${
                    num === currentPage
                      ? "bg-[#0a2548] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </div>

          {/* Crisp High-Resolution Document Page */}
          <div className="mx-auto max-w-4xl rounded-xl border border-slate-300 bg-white p-2 sm:p-4 shadow-sm">
            <div className="relative w-full aspect-[1240/1754] bg-white">
              <Image
                src={pageSrc}
                alt={`MPCB Consent to Operate Certificate - Page ${currentPage} of ${TOTAL_PAGES}`}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-contain"
                priority={currentPage === 1}
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-100 p-3 sm:p-4">
          <iframe
            src={`${pdfPath}#view=FitH`}
            title="MPCB Consent to Operate Certificate PDF"
            className="w-full h-[640px] rounded-lg border border-slate-300 bg-white"
          />
        </div>
      )}
    </div>
  );
}
