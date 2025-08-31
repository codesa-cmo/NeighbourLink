"use client"

import { useState } from "react"
import Link from "next/link"
import { parseCSV } from "@/lib/csv"

type ImportedListing = {
  id: string
  type: "community" | "venue"
  title: string
  description?: string
  latitude?: number
  longitude?: number
  source?: string
}

const samples = [
  {
    key: "acnc",
    name: "ACNC Charity Data (sample)",
    desc: "Local charities to seed community/volunteering.",
    file: "/data/acnc-charities-sample.csv",
    type: "community" as const,
    source: "ACNC Charity Data Hub",
  },
  {
    key: "glam",
    name: "GLAM Venues (sample)",
    desc: "Galleries, libraries, archives, museums near you.",
    file: "/data/glam-sample.csv",
    type: "venue" as const,
    source: "GLAM data",
  },
]

const STORAGE_KEY = "nl_import_listings_v1"

export default function DatasetsPage() {
  const [busy, setBusy] = useState<string | null>(null)
  const [count, setCount] = useState<number>(() => {
    if (typeof window === "undefined") return 0
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as ImportedListing[]).length : 0
    } catch {
      return 0
    }
  })
  const [message, setMessage] = useState<string>("")

  async function importSample(s: (typeof samples)[number]) {
    setBusy(s.key)
    setMessage("")
    try {
      const res = await fetch(s.file)
      const text = await res.text()
      const rows = parseCSV(text)
      const mapped: ImportedListing[] = rows.map((r) => ({
        id: r.id || `${s.key}-${(r.title || r.name || "item").toLowerCase().replace(/\s+/g, "-")}`,
        type: s.type,
        title: r.title || r.name || "Untitled",
        description: r.description || r.summary || "",
        latitude: r.latitude ? Number(r.latitude) : r.lat ? Number(r.lat) : undefined,
        longitude: r.longitude ? Number(r.longitude) : r.lng ? Number(r.lng) : undefined,
        source: s.source,
      }))

      const raw = window.localStorage.getItem(STORAGE_KEY)
      const existing: ImportedListing[] = raw ? JSON.parse(raw) : []
      const map = new Map<string, ImportedListing>(existing.map((x) => [x.id, x]))
      mapped.forEach((m) => map.set(m.id, m))
      const merged = Array.from(map.values())
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
      setCount(merged.length)
      setMessage(`Imported ${mapped.length} records from ${s.name}.`)
    } catch (e: any) {
      setMessage(`Import failed: ${e?.message || "Unknown error"}`)
    } finally {
      setBusy(null)
    }
  }

  function clearAll() {
    window.localStorage.removeItem(STORAGE_KEY)
    setCount(0)
    setMessage("Cleared imported records.")
  }

  return (
    <main>
      <section className="mx-auto w-full max-w-3xl px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold">Datasets</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Import sample datasets highlighted by the GovHack challenge to seed your app. View results in{" "}
            <Link href="/events" className="underline">
              Events
            </Link>{" "}
            and other pages.
          </p>
        </header>

        <div className="grid gap-4">
          {samples.map((s) => (
            <article key={s.key} className="rounded-lg border p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-medium">{s.name}</h2>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                  <p className="text-xs mt-1">Source: {s.source}</p>
                </div>
                <button
                  className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground disabled:opacity-50"
                  onClick={() => importSample(s)}
                  disabled={!!busy}
                >
                  {busy === s.key ? "Importing..." : "Import sample"}
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button className="rounded-md border px-3 py-2 text-sm" onClick={clearAll}>
            Clear imported data
          </button>
          <span className="text-sm text-muted-foreground">{count} imported records</span>
        </div>

        {message ? <p className="mt-3 text-sm">{message}</p> : null}
      </section>
    </main>
  )
}
