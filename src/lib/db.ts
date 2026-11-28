import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import {
  createSupabaseServiceClient,
  isSupabaseServerConfigured,
} from "./supabase/server";
import type {
  CreateEnquiryInput,
  EnquiryRecord,
  EnquiryStatus,
  EnquiryType,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "mk-traders.db");

let sqliteInstance: DatabaseSync | null = null;

function getSqliteDb(): DatabaseSync {
  if (sqliteInstance) return sqliteInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS enquiries (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      enquiry_type TEXT NOT NULL,
      company_name TEXT NOT NULL,
      contact_person TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      city_location TEXT NOT NULL,
      material_category TEXT NOT NULL,
      estimated_quantity TEXT NOT NULL,
      pickup_preferred_date TEXT,
      message TEXT,
      source_page TEXT NOT NULL DEFAULT '/',
      status TEXT NOT NULL DEFAULT 'new',
      admin_notes TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_enquiries_created ON enquiries(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_enquiries_status ON enquiries(status);
  `);

  sqliteInstance = db;
  return db;
}

function generateReferenceCode(): string {
  const year = new Date().getFullYear();
  const token = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `MKT-${year}-${token}`;
}

function mapSqliteRow(row: Record<string, unknown>): EnquiryRecord {
  return {
    id: String(row.id),
    reference_code: String(row.reference_code),
    enquiry_type: row.enquiry_type as EnquiryType,
    company_name: String(row.company_name),
    contact_person: String(row.contact_person),
    phone: String(row.phone),
    email: String(row.email),
    city_location: String(row.city_location),
    material_category: String(row.material_category),
    estimated_quantity: String(row.estimated_quantity),
    pickup_preferred_date: row.pickup_preferred_date
      ? String(row.pickup_preferred_date)
      : null,
    message: row.message ? String(row.message) : null,
    source_page: String(row.source_page || "/"),
    status: row.status as EnquiryStatus,
    admin_notes: row.admin_notes ? String(row.admin_notes) : null,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

export interface BackendStatusInfo {
  storageMode: "supabase" | "sqlite";
  supabaseConfigured: boolean;
  supabaseAuthConfigured: boolean;
  localAdminConfigured: boolean;
  requiredEnvVars: string[];
}

export function getBackendStatus(): BackendStatusInfo {
  const supabaseConfigured = isSupabaseServerConfigured();
  const supabaseAuthConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
  const localAdminConfigured = Boolean(
    process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD
  );

  const requiredEnvVars: string[] = [];
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL)
    requiredEnvVars.push("NEXT_PUBLIC_SUPABASE_URL");
  if (!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    requiredEnvVars.push("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY)
    requiredEnvVars.push("SUPABASE_SERVICE_ROLE_KEY");

  return {
    storageMode: supabaseConfigured ? "supabase" : "sqlite",
    supabaseConfigured,
    supabaseAuthConfigured,
    localAdminConfigured,
    requiredEnvVars,
  };
}

export async function createEnquiry(
  input: CreateEnquiryInput
): Promise<EnquiryRecord> {
  const now = new Date().toISOString();
  const record: EnquiryRecord = {
    id: crypto.randomUUID(),
    reference_code: generateReferenceCode(),
    enquiry_type: input.enquiry_type,
    company_name: input.company_name.trim(),
    contact_person: input.contact_person.trim(),
    phone: input.phone.trim(),
    email: input.email.trim().toLowerCase(),
    city_location: input.city_location.trim(),
    material_category: input.material_category.trim(),
    estimated_quantity: input.estimated_quantity.trim(),
    pickup_preferred_date: input.pickup_preferred_date?.trim() || null,
    message: input.message?.trim() || null,
    source_page: input.source_page?.trim() || "/",
    status: "new",
    admin_notes: null,
    created_at: now,
    updated_at: now,
  };

  if (isSupabaseServerConfigured()) {
    const supabase = createSupabaseServiceClient();
    if (!supabase) {
      throw new Error("Supabase service client could not be initialized.");
    }
    const { data, error } = await supabase
      .from("enquiries")
      .insert({
        id: record.id,
        reference_code: record.reference_code,
        enquiry_type: record.enquiry_type,
        company_name: record.company_name,
        contact_person: record.contact_person,
        phone: record.phone,
        email: record.email,
        city_location: record.city_location,
        material_category: record.material_category,
        estimated_quantity: record.estimated_quantity,
        pickup_preferred_date: record.pickup_preferred_date,
        message: record.message,
        source_page: record.source_page,
        status: record.status,
      })
      .select("*")
      .single();

    if (error) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    return data as EnquiryRecord;
  }

  const db = getSqliteDb();
  const stmt = db.prepare(`
    INSERT INTO enquiries (
      id, reference_code, enquiry_type, company_name, contact_person,
      phone, email, city_location, material_category, estimated_quantity,
      pickup_preferred_date, message, source_page, status, admin_notes,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  stmt.run(
    record.id,
    record.reference_code,
    record.enquiry_type,
    record.company_name,
    record.contact_person,
    record.phone,
    record.email,
    record.city_location,
    record.material_category,
    record.estimated_quantity,
    record.pickup_preferred_date,
    record.message,
    record.source_page,
    record.status,
    record.admin_notes,
    record.created_at,
    record.updated_at
  );

  return record;
}

export interface ListEnquiriesFilters {
  status?: string;
  enquiry_type?: string;
  search?: string;
}

export async function listEnquiries(
  filters: ListEnquiriesFilters = {}
): Promise<EnquiryRecord[]> {
  if (isSupabaseServerConfigured()) {
    const supabase = createSupabaseServiceClient();
    if (!supabase) {
      throw new Error("Supabase service client could not be initialized.");
    }

    let query = supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (filters.status && filters.status !== "all") {
      query = query.eq("status", filters.status);
    }
    if (filters.enquiry_type && filters.enquiry_type !== "all") {
      query = query.eq("enquiry_type", filters.enquiry_type);
    }

    const { data, error } = await query;
    if (error) {
      throw new Error(`Supabase query failed: ${error.message}`);
    }

    let rows = (data || []) as EnquiryRecord[];
    if (filters.search) {
      const q = filters.search.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.company_name.toLowerCase().includes(q) ||
          r.contact_person.toLowerCase().includes(q) ||
          r.reference_code.toLowerCase().includes(q) ||
          r.phone.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.city_location.toLowerCase().includes(q)
      );
    }
    return rows;
  }

  const db = getSqliteDb();
  const clauses: string[] = [];
  const params: string[] = [];

  if (filters.status && filters.status !== "all") {
    clauses.push("status = ?");
    params.push(filters.status);
  }
  if (filters.enquiry_type && filters.enquiry_type !== "all") {
    clauses.push("enquiry_type = ?");
    params.push(filters.enquiry_type);
  }
  if (filters.search) {
    const pattern = `%${filters.search.trim()}%`;
    clauses.push(
      "(company_name LIKE ? OR contact_person LIKE ? OR reference_code LIKE ? OR phone LIKE ? OR email LIKE ? OR city_location LIKE ?)"
    );
    params.push(pattern, pattern, pattern, pattern, pattern, pattern);
  }

  const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  const rows = db
    .prepare(`SELECT * FROM enquiries ${whereSql} ORDER BY created_at DESC`)
    .all(...params);

  return rows.map(mapSqliteRow);
}

export async function updateEnquiry(
  id: string,
  updates: { status?: EnquiryStatus; admin_notes?: string | null }
): Promise<EnquiryRecord | null> {
  const now = new Date().toISOString();

  if (isSupabaseServerConfigured()) {
    const supabase = createSupabaseServiceClient();
    if (!supabase) {
      throw new Error("Supabase service client could not be initialized.");
    }
    const payload: Record<string, unknown> = { updated_at: now };
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.admin_notes !== undefined)
      payload.admin_notes = updates.admin_notes;

    const { data, error } = await supabase
      .from("enquiries")
      .update(payload)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      if (error.code === "PGRST116") return null;
      throw new Error(`Supabase update failed: ${error.message}`);
    }
    return data as EnquiryRecord;
  }

  const db = getSqliteDb();
  const existing = db
    .prepare("SELECT * FROM enquiries WHERE id = ?")
    .get(id);
  if (!existing) return null;

  const nextStatus = updates.status ?? (existing.status as EnquiryStatus);
  const nextNotes =
    updates.admin_notes !== undefined
      ? updates.admin_notes
      : existing.admin_notes
        ? String(existing.admin_notes)
        : null;

  db.prepare(
    "UPDATE enquiries SET status = ?, admin_notes = ?, updated_at = ? WHERE id = ?"
  ).run(nextStatus, nextNotes, now, id);

  const updated = db.prepare("SELECT * FROM enquiries WHERE id = ?").get(id);
  return updated ? mapSqliteRow(updated) : null;
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  if (isSupabaseServerConfigured()) {
    const supabase = createSupabaseServiceClient();
    if (!supabase) {
      throw new Error("Supabase service client could not be initialized.");
    }
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) {
      throw new Error(`Supabase delete failed: ${error.message}`);
    }
    return true;
  }

  const db = getSqliteDb();
  const result = db.prepare("DELETE FROM enquiries WHERE id = ?").run(id);
  return result.changes > 0;
}
