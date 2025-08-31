"use client"
import { useMemo, useState } from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Filters } from "@/components/filters"
import { ItemCard } from "@/components/item-card"

const items = Array.from({ length: 8 }).map((_, i) => ({
  title: `Micro‑Meetup #${i + 1}`,
  meta: "Small group • 30–60 mins",
  category: "Community",
  distanceKm: (i + 1) * 0.6,
}))

export default function MicroMeetupsPage() {
  const [filters, setFilters] = useState<{ radius: number; categories: string[]; date: string }>({
    radius: 5,
    categories: [],
    date: "anytime",
  })

  const filtered = useMemo(() => {
    const byCategory = filters.categories.length ? items.filter((x) => filters.categories.includes(x.category)) : items
    const byRadius = filters.radius ? byCategory.filter((x) => (x.distanceKm ?? 0) <= filters.radius) : byCategory
    return byRadius
  }, [filters])

  return (
    <main>
      <SiteNav />
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Micro‑Meetups</h1>
          <p className="text-sm text-muted-foreground">Short, focused meetups to connect quickly.</p>
        </div>
        <Filters categories={["Community", "Learning", "Sports", "Support"]} onApply={setFilters} />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {filtered.map((it) => (
            <ItemCard key={it.title} {...it} imageQuery="neighbors%20meetup" />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
