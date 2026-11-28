"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { COMPANY, NAV_LINKS, getWhatsAppUrl } from "@/lib/company";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Hide marketing navigation on admin dashboard routes for clean workspace focus
  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200/90">
      {/* Top Corporate Compliance & Contact Bar */}
      <div className="bg-[#0a2548] text-slate-100 text-xs">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300 shrink-0">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              <span className="sm:hidden">MPCB &amp; CPCB Authorized</span>
              <span className="hidden sm:inline">
                MPCB Consented &amp; CPCB EPR Registered
              </span>
            </span>
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 truncate">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              {COMPANY.address.full}
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span>{COMPANY.phoneDisplay}</span>
            </a>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 font-medium text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="flex h-20 items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          >
            <div className="relative h-11 w-14 sm:h-12 sm:w-16 overflow-hidden rounded-lg bg-white border border-slate-200/80 p-1 shadow-xs">
              <Image
                src="/images/mk-traders-logo.jpeg"
                alt="MK Traders E-Waste Official Logo"
                fill
                sizes="64px"
                className="object-contain"
                priority
              />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-base sm:text-lg font-extrabold tracking-tight text-[#0a2548]">
                MK TRADERS
              </span>
              <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#0e8a44]">
                E-Waste Recycling
              </span>
            </div>
          </Link>

          {/* Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-0.5"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-emerald-50 text-[#0e8a44] font-semibold"
                      : "text-slate-700 hover:text-[#0a2548] hover:bg-slate-100/80"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600/30 bg-emerald-50 px-3 py-2 text-[13px] font-semibold text-[#0e8a44] hover:bg-emerald-100/80 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <Link
              href="/contact#enquiry-form"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0e8a44] px-3.5 py-2 text-[13px] font-semibold text-white shadow-sm hover:bg-[#0a6c35] transition-colors whitespace-nowrap"
            >
              <span>Request Pickup</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="xl:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 p-2.5 text-slate-700 hover:bg-slate-100"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white shadow-lg">
          <div className="mx-auto max-w-[1560px] px-4 sm:px-6 py-4 space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-emerald-50 text-[#0e8a44] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-800"
              >
                <Phone className="h-4 w-4 text-[#0b4f9c]" />
                <span>Call {COMPANY.phoneDisplay}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-600/30 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-[#0e8a44]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Chat</span>
              </a>
              <Link
                href="/contact#enquiry-form"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0e8a44] px-4 py-2.5 text-sm font-semibold text-white"
              >
                <span>Request Pickup</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
