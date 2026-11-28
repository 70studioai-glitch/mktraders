import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { getBackendStatus, listEnquiries } from "@/lib/db";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

async function AdminDashboardLoader() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [enquiries, backendStatus] = await Promise.all([
    listEnquiries(),
    Promise.resolve(getBackendStatus()),
  ]);

  return (
    <AdminDashboardClient
      initialEnquiries={enquiries}
      backendStatus={backendStatus}
      adminEmail={session.email}
      authProvider={session.provider}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-100 flex items-center justify-center text-sm font-medium text-slate-600">
          Loading MK Traders Admin Console...
        </div>
      }
    >
      <AdminDashboardLoader />
    </Suspense>
  );
}
