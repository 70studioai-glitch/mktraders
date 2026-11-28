export type EnquiryType =
  | "pickup_request"
  | "quotation"
  | "itad"
  | "copper_cable"
  | "general";

export type EnquiryStatus =
  | "new"
  | "in_review"
  | "quoted"
  | "scheduled"
  | "completed"
  | "archived";

export interface EnquiryRecord {
  id: string;
  reference_code: string;
  enquiry_type: EnquiryType;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  city_location: string;
  material_category: string;
  estimated_quantity: string;
  pickup_preferred_date: string | null;
  message: string | null;
  source_page: string;
  status: EnquiryStatus;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface CreateEnquiryInput {
  enquiry_type: EnquiryType;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  city_location: string;
  material_category: string;
  estimated_quantity: string;
  pickup_preferred_date?: string | null;
  message?: string | null;
  source_page?: string;
}

export const ENQUIRY_TYPE_LABELS: Record<EnquiryType, string> = {
  pickup_request: "Pickup Request",
  quotation: "Bulk Quotation",
  itad: "IT Asset Disposal (ITAD)",
  copper_cable: "Copper & Cable Scrap",
  general: "General B2B Enquiry",
};

export const ENQUIRY_STATUS_LABELS: Record<EnquiryStatus, string> = {
  new: "New",
  in_review: "In Review",
  quoted: "Quoted",
  scheduled: "Pickup Scheduled",
  completed: "Completed",
  archived: "Archived",
};

export const MATERIAL_CATEGORIES = [
  "Mixed Corporate E-Waste",
  "IT Hardware (Laptops, Desktops, Servers)",
  "Networking & Data Centre Equipment",
  "Insulated Copper Wire & PVC Cables",
  "Jelly-Filled Copper & Aluminium Cables",
  "Electrical Switchgear, UPS & Batteries",
  "Telecom & Industrial Electronics",
  "Bulk Mixed Industrial Scrap Lot",
] as const;

export const QUANTITY_TIERS = [
  "Under 250 kg",
  "250 kg – 1 Metric Ton (MT)",
  "1 MT – 5 Metric Tons (MT)",
  "5 MT – 20 Metric Tons (MT)",
  "20+ Metric Tons (Bulk / Contract)",
] as const;
