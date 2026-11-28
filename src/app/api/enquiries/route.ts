import { NextResponse } from "next/server";
import { createEnquiry } from "@/lib/db";
import type { CreateEnquiryInput, EnquiryType } from "@/lib/types";

const VALID_TYPES: EnquiryType[] = [
  "pickup_request",
  "quotation",
  "itad",
  "copper_cable",
  "general",
];

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<CreateEnquiryInput>;

    const errors: Record<string, string> = {};

    const enquiryType = body.enquiry_type || "pickup_request";
    if (!VALID_TYPES.includes(enquiryType)) {
      errors.enquiry_type = "Please select a valid enquiry type.";
    }
    if (!body.company_name || body.company_name.trim().length < 2) {
      errors.company_name = "Company or organisation name is required.";
    }
    if (!body.contact_person || body.contact_person.trim().length < 2) {
      errors.contact_person = "Contact person name is required.";
    }
    if (!body.phone || !validatePhone(body.phone)) {
      errors.phone = "Enter a valid 10–15 digit phone or WhatsApp number.";
    }
    if (!body.email || !validateEmail(body.email.trim())) {
      errors.email = "Enter a valid business email address.";
    }
    if (!body.city_location || body.city_location.trim().length < 2) {
      errors.city_location = "Pickup city or industrial area is required.";
    }
    if (!body.material_category || body.material_category.trim().length < 2) {
      errors.material_category = "Please select a material category.";
    }
    if (!body.estimated_quantity || body.estimated_quantity.trim().length < 1) {
      errors.estimated_quantity = "Please select an estimated quantity.";
    }

    if (Object.keys(errors).length > 0) {
      return NextResponse.json(
        { error: "Please check the highlighted fields.", fieldErrors: errors },
        { status: 400 }
      );
    }

    const created = await createEnquiry({
      enquiry_type: enquiryType,
      company_name: body.company_name!,
      contact_person: body.contact_person!,
      phone: body.phone!,
      email: body.email!,
      city_location: body.city_location!,
      material_category: body.material_category!,
      estimated_quantity: body.estimated_quantity!,
      pickup_preferred_date: body.pickup_preferred_date ?? null,
      message: body.message ?? null,
      source_page: body.source_page || "/",
    });

    return NextResponse.json(
      {
        success: true,
        reference_code: created.reference_code,
        enquiry: {
          id: created.id,
          reference_code: created.reference_code,
          enquiry_type: created.enquiry_type,
          company_name: created.company_name,
          created_at: created.created_at,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to create enquiry:", err);
    return NextResponse.json(
      {
        error:
          "Unable to save your enquiry right now. Please try again or reach us directly on +91 7208390966.",
      },
      { status: 500 }
    );
  }
}
