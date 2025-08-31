"use client"

import { useEffect, useMemo, useState } from "react"

const STORAGE_KEY = "nl_import_listings_v1"

export type ImportedListing = {
  id: string
  type: string // "event" | "volunteering" | "venue" | "community"
  title: string
  description?: string
  latitude?: number
  longitude?: number
  starts_at?: string
  source?: string // e.g., "ACNC", "GLAM"
}

export function useImportedListings() {
  const [items, setItems] = useState<ImportedListing[]>([])

  useEffect(() => {
    try {
      const raw = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null
      if (raw) {
        const parsed = JSON.parse(raw) as ImportedListing[]
        setItems(parsed)
      }
    } catch {}
  }, [])

  const save = (rows: ImportedListing[]) => {
    setItems(rows)
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(rows))
    }
  }

  const addBulk = (rows: ImportedListing[]) => {
    const map = new Map<string, ImportedListing>()
    items.forEach((r) => map.set(r.id, r))
    rows.forEach((r) => map.set(r.id, r))
    const merged = Array.from(map.values())
    save(merged)
  }

  const clearAll = () => save([])

  const byType = useMemo(
    () => ({
      event: items.filter((x) => x.type === "event"),
      volunteering: items.filter((x) => x.type === "volunteering"),
      venue: items.filter((x) => x.type === "venue"),
      community: items.filter((x) => x.type === "community"),
      all: items,
    }),
    [items],
  )

  return { items, byType, addBulk, clearAll }
}
