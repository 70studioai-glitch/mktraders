import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getBackendStatus, listEnquiries } from "@/lib/db";

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "all";
  const enquiry_type = searchParams.get("type") || "all";
  const search = searchParams.get("q") || "";

  try {
    const enquiries = await listEnquiries({ status, enquiry_type, search });
    const backend = getBackendStatus();
    return NextResponse.json({ enquiries, backend, session });
  } catch (err) {
    console.error("Failed to load enquiries:", err);
    return NextResponse.json(
      { error: "Failed to query enquiries." },
      { status: 500 }
    );
  }
}
