import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { deleteEnquiry, updateEnquiry } from "@/lib/db";
import type { EnquiryStatus } from "@/lib/types";

const VALID_STATUSES: EnquiryStatus[] = [
  "new",
  "in_review",
  "quoted",
  "scheduled",
  "completed",
  "archived",
];

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const body = (await request.json()) as {
      status?: EnquiryStatus;
      admin_notes?: string | null;
    };

    if (body.status && !VALID_STATUSES.includes(body.status)) {
      return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    }

    const updated = await updateEnquiry(id, {
      status: body.status,
      admin_notes: body.admin_notes,
    });

    if (!updated) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return NextResponse.json({ enquiry: updated });
  } catch (err) {
    console.error("Failed to update enquiry:", err);
    return NextResponse.json(
      { error: "Failed to update enquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  try {
    const deleted = await deleteEnquiry(id);
    if (!deleted) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Failed to delete enquiry:", err);
    return NextResponse.json(
      { error: "Failed to delete enquiry." },
      { status: 500 }
    );
  }
}
