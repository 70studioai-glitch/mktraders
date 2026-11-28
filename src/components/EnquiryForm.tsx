"use client";

import { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  MessageCircle,
  Truck,
  FileSpreadsheet,
} from "lucide-react";
import {
  ENQUIRY_TYPE_LABELS,
  MATERIAL_CATEGORIES,
  QUANTITY_TIERS,
  type EnquiryType,
} from "@/lib/types";
import { getWhatsAppUrl } from "@/lib/company";

interface EnquiryFormProps {
  defaultType?: EnquiryType;
  defaultMaterial?: string;
  sourcePage?: string;
  compact?: boolean;
  title?: string;
  subtitle?: string;
}

export function EnquiryForm({
  defaultType = "pickup_request",
  defaultMaterial = MATERIAL_CATEGORIES[0],
  sourcePage = "/",
  compact = false,
  title = "Request a Pickup or Bulk Quotation",
  subtitle = "Submit your material details and our B2B recycling desk will respond with pickup scheduling or commercial pricing.",
}: EnquiryFormProps) {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultType);
  const [companyName, setCompanyName] = useState("");
  const [contactPerson, setContactPerson] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [cityLocation, setCityLocation] = useState("");
  const [materialCategory, setMaterialCategory] = useState(defaultMaterial);
  const [estimatedQuantity, setEstimatedQuantity] = useState<string>(
    QUANTITY_TIERS[1]
  );
  const [pickupDate, setPickupDate] = useState("");
  const [message, setMessage] = useState("");

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function validateClient(): boolean {
    const errors: Record<string, string> = {};
    if (companyName.trim().length < 2) {
      errors.company_name = "Enter your company or organisation name.";
    }
    if (contactPerson.trim().length < 2) {
      errors.contact_person = "Enter a contact person name.";
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = "Enter a valid 10–15 digit phone or WhatsApp number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Enter a valid business email address.";
    }
    if (cityLocation.trim().length < 2) {
      errors.city_location = "Enter pickup city or industrial area.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError(null);
    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiry_type: enquiryType,
          company_name: companyName,
          contact_person: contactPerson,
          phone,
          email,
          city_location: cityLocation,
          material_category: materialCategory,
          estimated_quantity: estimatedQuantity,
          pickup_preferred_date: pickupDate || null,
          message: message || null,
          source_page: sourcePage,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        reference_code?: string;
        error?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setFormError(data.error || "Unable to submit your enquiry.");
        return;
      }

      setSubmittedRef(data.reference_code || "SUBMITTED");
    } catch {
      setFormError(
        "Network error while submitting your request. Please try again or contact us on +91 7208390966."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setSubmittedRef(null);
    setCompanyName("");
    setContactPerson("");
    setPhone("");
    setEmail("");
    setCityLocation("");
    setPickupDate("");
    setMessage("");
    setFieldErrors({});
    setFormError(null);
  }

  if (submittedRef) {
    const waText = `Hello MK Traders, I just submitted an enquiry (Ref: ${submittedRef}) from ${companyName} for ${materialCategory} (${estimatedQuantity}) in ${cityLocation}.`;
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="rounded-xl bg-[#0e8a44] p-3 text-white shrink-0">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-3">
            <div>
              <span className="inline-block rounded-full bg-emerald-100 px-3 py-0.5 text-xs font-semibold text-[#0e8a44]">
                Enquiry Recorded
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-slate-900">
                Thank you — Your B2B Request Is Confirmed
              </h3>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              Your {ENQUIRY_TYPE_LABELS[enquiryType].toLowerCase()} has been
              logged in our system under reference{" "}
              <strong className="font-mono text-[#0a2548]">
                {submittedRef}
              </strong>
              . Our compliance and logistics team will contact you shortly.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={getWhatsAppUrl(waText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0e8a44] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0a6c35] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Share Reference on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Submit Another Enquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
      <div className="mb-6">
        <h3 className="font-display text-xl sm:text-2xl font-bold text-[#0a2548]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">{subtitle}</p>
      </div>

      {/* Enquiry Type Switcher */}
      <div className="mb-6">
        <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
          Enquiry Purpose
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {(
            [
              {
                key: "pickup_request",
                label: "Request Pickup",
                icon: Truck,
              },
              {
                key: "quotation",
                label: "Get Quotation",
                icon: FileSpreadsheet,
              },
              {
                key: "itad",
                label: "IT Asset Disposal",
                icon: CheckCircle2,
              },
            ] as const
          ).map((option) => {
            const Icon = option.icon;
            const active = enquiryType === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => setEnquiryType(option.key)}
                className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "border-[#0e8a44] bg-emerald-50 text-[#0e8a44]"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
        <div className="mt-2 grid grid-cols-1 sm:flex sm:flex-wrap gap-2">
          {(["copper_cable", "general"] as const).map((key) => {
            const active = enquiryType === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setEnquiryType(key)}
                className={`min-h-[40px] sm:min-h-[36px] rounded-lg border px-3 py-2 sm:py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[#0b4f9c] bg-sky-50 text-[#0b4f9c]"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                {ENQUIRY_TYPE_LABELS[key]}
              </button>
            );
          })}
        </div>
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800"
        >
          <AlertCircle className="h-4 w-4 mt-0.5 shrink-0 text-red-600" />
          <span>{formError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div
          className={`grid grid-cols-1 ${compact ? "sm:grid-cols-2" : "md:grid-cols-2"} gap-4`}
        >
          <div>
            <label
              htmlFor="company_name"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Company / Organisation Name *
            </label>
            <input
              id="company_name"
              name="company_name"
              type="text"
              required
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g., Apex Technologies Pvt. Ltd."
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            {fieldErrors.company_name && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.company_name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact_person"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Contact Person *
            </label>
            <input
              id="contact_person"
              name="contact_person"
              type="text"
              required
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              placeholder="Full Name & Designation"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            {fieldErrors.contact_person && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.contact_person}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Phone / WhatsApp Number *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            {fieldErrors.phone && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.phone}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Business Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="procurement@company.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            {fieldErrors.email && (
              <p className="mt-1 text-xs text-red-600">{fieldErrors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="city_location"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Pickup City / Industrial Area *
            </label>
            <input
              id="city_location"
              name="city_location"
              type="text"
              required
              value={cityLocation}
              onChange={(e) => setCityLocation(e.target.value)}
              placeholder="e.g., Thane / Navi Mumbai / Pune / Andheri"
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
            {fieldErrors.city_location && (
              <p className="mt-1 text-xs text-red-600">
                {fieldErrors.city_location}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="material_category"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Material Category *
            </label>
            <select
              id="material_category"
              name="material_category"
              value={materialCategory}
              onChange={(e) => setMaterialCategory(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              {MATERIAL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="estimated_quantity"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Estimated Quantity / Lot Size *
            </label>
            <select
              id="estimated_quantity"
              name="estimated_quantity"
              value={estimatedQuantity}
              onChange={(e) => setEstimatedQuantity(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              {QUANTITY_TIERS.map((tier) => (
                <option key={tier} value={tier}>
                  {tier}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="pickup_preferred_date"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Preferred Pickup Date (Optional)
            </label>
            <input
              id="pickup_preferred_date"
              name="pickup_preferred_date"
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold text-slate-700 mb-1.5"
          >
            Asset Summary / Compliance Requirements (Optional)
          </label>
          <textarea
            id="message"
            name="message"
            rows={compact ? 2 : 3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share brief asset counts (e.g. 50 laptops, 4 server racks, 1.5 MT copper cables) or documentation needs (Form-2 / Destruction Certificate)."
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0e8a44] focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0e8a44] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#0a6c35] disabled:opacity-60 transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Submit B2B Enquiry</span>
              </>
            )}
          </button>

          <a
            href={getWhatsAppUrl(
              `Hello MK Traders, I would like a quick quotation / pickup for ${materialCategory}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs font-semibold text-[#0b4f9c] hover:text-[#0a2548] transition-colors"
          >
            <MessageCircle className="h-4 w-4 text-[#0e8a44]" />
            <span>Or send inventory list directly via WhatsApp</span>
          </a>
        </div>
      </form>
    </div>
  );
}
