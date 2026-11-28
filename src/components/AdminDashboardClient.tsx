"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Database,
  Download,
  ExternalLink,
  LogOut,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import {
  ENQUIRY_STATUS_LABELS,
  ENQUIRY_TYPE_LABELS,
  type EnquiryRecord,
  type EnquiryStatus,
} from "@/lib/types";
import type { BackendStatusInfo } from "@/lib/db";

interface AdminDashboardClientProps {
  initialEnquiries: EnquiryRecord[];
  backendStatus: BackendStatusInfo;
  adminEmail: string;
  authProvider: "supabase" | "local";
}

const STATUS_BADGE_CLASS: Record<EnquiryStatus, string> = {
  new: "bg-emerald-100 text-emerald-800 border-emerald-200",
  in_review: "bg-sky-100 text-sky-800 border-sky-200",
  quoted: "bg-amber-100 text-amber-800 border-amber-200",
  scheduled: "bg-indigo-100 text-indigo-800 border-indigo-200",
  completed: "bg-slate-200 text-slate-800 border-slate-300",
  archived: "bg-slate-100 text-slate-500 border-slate-200",
};

export function AdminDashboardClient({
  initialEnquiries,
  backendStatus,
  adminEmail,
  authProvider,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialEnquiries[0]?.id ?? null
  );
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [refreshing, setRefreshing] = useState(false);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<string>(
    initialEnquiries[0]?.admin_notes ?? ""
  );
  const [feedback, setFeedback] = useState<string | null>(null);

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (typeFilter !== "all" && item.enquiry_type !== typeFilter) return false;
      if (q) {
        const hay = [
          item.reference_code,
          item.company_name,
          item.contact_person,
          item.phone,
          item.email,
          item.city_location,
          item.material_category,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [enquiries, statusFilter, typeFilter, searchQuery]);

  const selected = useMemo(
    () => enquiries.find((e) => e.id === selectedId) ?? null,
    [enquiries, selectedId]
  );

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === "new").length,
      activePipeline: enquiries.filter((e) =>
        ["in_review", "quoted", "scheduled"].includes(e.status)
      ).length,
      completed: enquiries.filter((e) => e.status === "completed").length,
    };
  }, [enquiries]);

  function selectRow(row: EnquiryRecord) {
    setSelectedId(row.id);
    setNotesDraft(row.admin_notes ?? "");
    setFeedback(null);
  }

  async function refreshList() {
    setRefreshing(true);
    try {
      const res = await fetch("/api/admin/enquiries", { cache: "no-store" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = (await res.json()) as { enquiries?: EnquiryRecord[] };
      if (data.enquiries) {
        setEnquiries(data.enquiries);
      }
    } finally {
      setRefreshing(false);
    }
  }

  async function updateEnquiryRecord(
    id: string,
    payload: { status?: EnquiryStatus; admin_notes?: string | null }
  ) {
    setSavingId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = (await res.json()) as { enquiry?: EnquiryRecord };
      if (res.ok && data.enquiry) {
        setEnquiries((prev) =>
          prev.map((item) => (item.id === id ? data.enquiry! : item))
        );
        setFeedback("Enquiry updated successfully.");
      }
    } finally {
      setSavingId(null);
    }
  }

  async function removeEnquiry(id: string) {
    setSavingId(id);
    try {
      const res = await fetch(`/api/admin/enquiries/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setEnquiries((prev) => {
          const next = prev.filter((item) => item.id !== id);
          if (selectedId === id) {
            setSelectedId(next[0]?.id ?? null);
            setNotesDraft(next[0]?.admin_notes ?? "");
          }
          return next;
        });
      }
    } finally {
      setSavingId(null);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  function exportCsv() {
    const headers = [
      "Reference",
      "Status",
      "Type",
      "Company",
      "Contact Person",
      "Phone",
      "Email",
      "City",
      "Material Category",
      "Quantity",
      "Preferred Date",
      "Source Page",
      "Created At",
    ];
    const escape = (val: string | null | undefined) =>
      `"${String(val ?? "").replace(/"/g, '""')}"`;

    const rows = filteredEnquiries.map((e) =>
      [
        e.reference_code,
        e.status,
        e.enquiry_type,
        e.company_name,
        e.contact_person,
        e.phone,
        e.email,
        e.city_location,
        e.material_category,
        e.estimated_quantity,
        e.pickup_preferred_date,
        e.source_page,
        e.created_at,
      ]
        .map(escape)
        .join(",")
    );

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `mk-traders-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Admin Top Header */}
      <header className="bg-[#0a2548] text-white border-b border-slate-800">
        <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 min-h-16 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative h-9 w-12 rounded bg-white p-0.5 overflow-hidden shrink-0">
              <Image
                src="/images/mk-traders-logo.jpeg"
                alt="MK Traders Logo"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base font-bold truncate">
                MK Traders Console
              </p>
              <p className="text-[11px] text-slate-300 truncate">
                {adminEmail} ({authProvider})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/"
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-slate-100 hover:bg-white/10"
            >
              <span>Public Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/20"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1560px] px-4 sm:px-6 lg:px-10 xl:px-12 py-8 space-y-6">
        {/* Transparent Storage / Supabase Status Banner */}
        <div
          className={`rounded-xl border p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
            backendStatus.storageMode === "supabase"
              ? "border-emerald-200 bg-emerald-50 text-emerald-900"
              : "border-amber-200 bg-amber-50 text-amber-950"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {backendStatus.storageMode === "supabase" ? (
              <Database className="h-4 w-4 text-emerald-700 mt-0.5 shrink-0" />
            ) : (
              <AlertTriangle className="h-4 w-4 text-amber-700 mt-0.5 shrink-0" />
            )}
            <div>
              <p className="font-semibold">
                {backendStatus.storageMode === "supabase"
                  ? "Database Mode: Supabase PostgreSQL Connected"
                  : "Database Mode: Local SQLite Fallback Active (data/mk-traders.db)"}
              </p>
              {backendStatus.storageMode === "sqlite" && (
                <p className="mt-0.5 text-amber-900/90">
                  Supabase credentials are not configured yet. To switch to
                  Supabase PostgreSQL &amp; Auth, apply{" "}
                  <code>supabase/schema.sql</code> and set:{" "}
                  <code>{backendStatus.requiredEnvVars.join(", ")}</code>.
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={refreshList}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0e8a44] px-3.5 py-2 font-semibold text-white hover:bg-[#0a6c35]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Enquiries", value: counts.total, tone: "text-[#0a2548]" },
            { label: "New / Unactioned", value: counts.newCount, tone: "text-[#0e8a44]" },
            { label: "In Review / Scheduled", value: counts.activePipeline, tone: "text-[#0b4f9c]" },
            { label: "Completed Pickups", value: counts.completed, tone: "text-slate-700" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {stat.label}
              </p>
              <p className={`mt-1 font-display text-2xl font-extrabold ${stat.tone}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="rounded-xl border border-slate-200 bg-white p-4 flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by reference, company, contact, phone, email, or city..."
              className="w-full min-h-[42px] rounded-lg border border-slate-300 pl-9 pr-3.5 py-2 text-sm focus:border-[#0e8a44] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:flex gap-2.5">
            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
            >
              <option value="all">All Statuses</option>
              {Object.entries(ENQUIRY_STATUS_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by enquiry type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700"
            >
              <option value="all">All Enquiry Types</option>
              {Object.entries(ENQUIRY_TYPE_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Main Split View: Enquiries Table + Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white shadow-xs overflow-hidden">
            {filteredEnquiries.length === 0 ? (
              <div className="p-10 text-center text-sm text-slate-500">
                No enquiries match your current filters. New leads submitted via
                the homepage, ITAD, copper/cable, or contact forms will appear
                here automatically.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Ref &amp; Company</th>
                      <th className="px-4 py-3">Category &amp; Qty</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {filteredEnquiries.map((row) => {
                      const active = row.id === selectedId;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => selectRow(row)}
                          className={`cursor-pointer transition-colors ${
                            active ? "bg-emerald-50/70" : "hover:bg-slate-50"
                          }`}
                        >
                          <td className="px-4 py-3.5 align-top">
                            <p className="font-mono text-xs font-bold text-[#0b4f9c]">
                              {row.reference_code}
                            </p>
                            <p className="font-semibold text-[#0a2548]">
                              {row.company_name}
                            </p>
                            <p className="text-xs text-slate-500">
                              {row.contact_person} • {row.city_location}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 align-top">
                            <p className="text-xs font-semibold text-slate-700">
                              {ENQUIRY_TYPE_LABELS[row.enquiry_type]}
                            </p>
                            <p className="text-xs text-slate-600">
                              {row.material_category}
                            </p>
                            <p className="text-xs font-medium text-[#0e8a44]">
                              {row.estimated_quantity}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 align-top">
                            <span
                              className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                                STATUS_BADGE_CLASS[row.status]
                              }`}
                            >
                              {ENQUIRY_STATUS_LABELS[row.status]}
                            </span>
                            <p className="mt-1 text-[11px] text-slate-400">
                              {new Date(row.created_at).toLocaleDateString("en-IN")}
                            </p>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Selected Lead Inspector */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            {!selected ? (
              <p className="text-sm text-slate-500 py-8 text-center">
                Select an enquiry from the table to inspect details, update
                status, or record internal notes.
              </p>
            ) : (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
                  <div>
                    <span className="font-mono text-xs font-bold text-[#0b4f9c]">
                      {selected.reference_code}
                    </span>
                    <h2 className="mt-0.5 font-display text-xl font-bold text-[#0a2548]">
                      {selected.company_name}
                    </h2>
                    <p className="text-xs text-slate-500">
                      Submitted {new Date(selected.created_at).toLocaleString("en-IN")} from{" "}
                      <code>{selected.source_page}</code>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeEnquiry(selected.id)}
                    disabled={savingId === selected.id}
                    aria-label="Delete enquiry"
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                {feedback && (
                  <div className="flex items-center gap-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs font-semibold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{feedback}</span>
                  </div>
                )}

                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <dt className="text-xs text-slate-500">Contact Person</dt>
                    <dd className="font-semibold text-slate-900">
                      {selected.contact_person}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Phone / WhatsApp</dt>
                    <dd className="font-semibold text-slate-900">
                      {selected.phone}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Email</dt>
                    <dd className="font-medium text-slate-800 break-all">
                      {selected.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">City / Location</dt>
                    <dd className="font-medium text-slate-800">
                      {selected.city_location}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Material Category</dt>
                    <dd className="font-medium text-slate-800">
                      {selected.material_category}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-slate-500">Estimated Quantity</dt>
                    <dd className="font-semibold text-[#0e8a44]">
                      {selected.estimated_quantity}
                    </dd>
                  </div>
                  {selected.pickup_preferred_date && (
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-slate-500">
                        Preferred Pickup Date
                      </dt>
                      <dd className="font-medium text-slate-900">
                        {selected.pickup_preferred_date}
                      </dd>
                    </div>
                  )}
                </dl>

                {selected.message && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700">
                    <p className="font-semibold text-slate-500 uppercase tracking-wider mb-1">
                      Client Notes
                    </p>
                    <p className="whitespace-pre-wrap leading-relaxed">
                      {selected.message}
                    </p>
                  </div>
                )}

                {/* Quick Contact Actions */}
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`tel:${selected.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#0b4f9c]" />
                    <span>Call Lead</span>
                  </a>
                  <a
                    href={`https://wa.me/${selected.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                      `Hello ${selected.contact_person}, regarding your MK Traders enquiry (${selected.reference_code}) for ${selected.material_category}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0e8a44] px-3 py-2 text-xs font-semibold text-white hover:bg-[#0a6c35]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp Lead</span>
                  </a>
                </div>

                {/* Status & Admin Notes Update */}
                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <div>
                    <label
                      htmlFor="lead-status"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Pipeline Status
                    </label>
                    <select
                      id="lead-status"
                      value={selected.status}
                      disabled={savingId === selected.id}
                      onChange={(e) =>
                        updateEnquiryRecord(selected.id, {
                          status: e.target.value as EnquiryStatus,
                        })
                      }
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                    >
                      {Object.entries(ENQUIRY_STATUS_LABELS).map(([k, label]) => (
                        <option key={k} value={k}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="admin-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Internal Operations / Quote Notes
                    </label>
                    <textarea
                      id="admin-notes"
                      rows={3}
                      value={notesDraft}
                      onChange={(e) => setNotesDraft(e.target.value)}
                      placeholder="Log quoted rate, vehicle assignment, or Form-2 manifest reference..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900"
                    />
                    <button
                      type="button"
                      disabled={savingId === selected.id}
                      onClick={() =>
                        updateEnquiryRecord(selected.id, {
                          admin_notes: notesDraft,
                        })
                      }
                      className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#0a2548] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0b4f9c] disabled:opacity-60"
                    >
                      {savingId === selected.id ? "Saving..." : "Save Notes"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
