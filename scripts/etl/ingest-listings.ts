// Ingest listings from a CSV file into Supabase (service role required).
// Usage:
//   node scripts/etl/ingest-listings.ts scripts/data/sample-listings.csv
// Options:
//   --dry    Perform a dry run (parse and validate only)
//
// CSV headers (case-insensitive):
// title,description,type,category,org_name,location_text,url,source,starts_at,ends_at,lat,lng,is_published
//
// Notes:
// - `type` must be one of: event | volunteer | coffee | meetup
// - starts_at / ends_at should be ISO-8601 or a parseable date string
// - lat/lng are required numbers
// - Uses SUPABASE_URL + SUPABASE_SERVICE_ROLE_KEY to bypass RLS for ingestion

import fs from "node:fs/promises"
import path from "node:path"
import Papa from "papaparse"
import { createClient } from "@supabase/supabase-js"

type ListingRow = {
  title: string
  description?: string
  type?: string
  category?: string
  org_name?: string
  location_text?: string
  url?: string
  source?: string
  starts_at?: string
  ends_at?: string
  lat: string | number
  lng: string | number
  is_published?: string | boolean
}

const VALID_TYPES = new Set(["event", "volunteer", "coffee", "meetup"])

function toBool(val: unknown): boolean {
  if (typeof val === "boolean") return val
  if (typeof val === "string") return ["1", "true", "yes", "y"].includes(val.toLowerCase())
  return false
}

function toISO(val?: string): string | null {
  if (!val) return null
  const d = new Date(val)
  return isNaN(d.getTime()) ? null : d.toISOString()
}

function normalize(row: ListingRow) {
  const t = (row.type || "event").toString().toLowerCase()
  if (!VALID_TYPES.has(t)) {
    throw new Error(`Invalid type "${row.type}". Must be one of: ${Array.from(VALID_TYPES).join(", ")}`)
  }

  const lat = typeof row.lat === "string" ? Number.parseFloat(row.lat) : row.lat
  const lng = typeof row.lng === "string" ? Number.parseFloat(row.lng) : row.lng
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    throw new Error(`Invalid lat/lng "${row.lat}, ${row.lng}"`)
  }

  return {
    title: row.title?.trim(),
    description: row.description?.trim() || null,
    type: t,
    category: row.category?.trim() || null,
    org_name: row.org_name?.trim() || null,
    location_text: row.location_text?.trim() || null,
    url: row.url?.trim() || null,
    source: row.source?.trim() || "etl",
    starts_at: toISO(row.starts_at || undefined),
    ends_at: toISO(row.ends_at || undefined),
    lat,
    lng,
    is_published: toBool(row.is_published ?? true),
  }
}

async function main() {
  const [fileArg, ...rest] = process.argv.slice(2)
  const dryRun = rest.includes("--dry")

  if (!fileArg) {
    console.error("Usage: node scripts/etl/ingest-listings.ts <path-to-csv> [--dry]")
    process.exit(1)
  }

  const filePath = path.resolve(process.cwd(), fileArg)
  const csvText = await fs.readFile(filePath, "utf8")

  const parsed = Papa.parse<ListingRow>(csvText, {
    header: true,
    skipEmptyLines: true,
    transformHeader: (h) => h.trim().toLowerCase(),
  })
  if (parsed.errors?.length) {
    console.error("CSV parse errors:", parsed.errors)
    process.exit(1)
  }

  const rawRows = parsed.data.filter((r) => r && r.title && r.lat != null && r.lng != null)
  const rows = rawRows.map((r, i) => {
    try {
      const n = normalize(r)
      if (!n.title) throw new Error("Missing title")
      return n
    } catch (e: any) {
      throw new Error(`Row ${i + 2}: ${e.message}`)
    }
  })

  console.log(`[ETL] Parsed ${rows.length} rows from ${fileArg}`)
  if (dryRun) {
    console.log("[ETL] Dry run: first 3 rows preview:", rows.slice(0, 3))
    process.exit(0)
  }

  const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const SERVICE_ROLE = process.env.SUPABASE_SERVICE_ROLE_KEY

  if (!SUPABASE_URL || !SERVICE_ROLE) {
    console.error("Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in environment.")
    process.exit(1)
  }

  const supabase = createClient(SUPABASE_URL, SERVICE_ROLE)

  // Batch insert to avoid payload limits
  const chunkSize = 200
  let inserted = 0

  for (let i = 0; i < rows.length; i += chunkSize) {
    const chunk = rows.slice(i, i + chunkSize)
    const { error, count } = await supabase.from("listings").insert(chunk, { count: "exact" })
    if (error) {
      console.error(`[ETL] Insert error at batch starting ${i}:`, error.message)
      process.exit(1)
    }
    inserted += count ?? chunk.length
    console.log(`[ETL] Inserted batch ${i / chunkSize + 1}: +${count ?? chunk.length} (total ${inserted})`)
  }

  console.log(`[ETL] Done. Inserted ${inserted} rows.`)
}

main().catch((e) => {
  console.error("[ETL] Fatal:", e)
  process.exit(1)
})
