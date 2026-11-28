import Link from "next/link";
import { ChevronRight, ArrowRight, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/company";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbLabel: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumbLabel,
  primaryCtaLabel = "Request a Pickup",
  primaryCtaHref = "/contact#enquiry-form",
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0a2548] via-[#0b3b75] to-[#0a2548] text-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,138,68,0.22),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 py-14 sm:py-18">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-1.5 text-xs font-medium text-slate-300"
        >
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
          <span className="text-emerald-300">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            {eyebrow}
          </span>
          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            {title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed">
            {description}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={primaryCtaHref}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0e8a44] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0a6c35] transition-colors"
            >
              <span>{primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-emerald-300" />
              <span>WhatsApp B2B Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
