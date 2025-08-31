"use client"
import { useMemo, useState } from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Filters } from "@/components/filters"
import { ItemCard } from "@/components/item-card"

const items = Array.from({ length: 6 }).map((_, i) => ({
  title: `Volunteer Opportunity #${i + 1}`,
  meta: "2–4 hrs • Flexible",
  category: "Civic",
  distanceKm: (i + 2) * 1.1,
}))

export default function VolunteeringPage() {
  const [filters, setFilters] = useState<{ radius: number; categories: string[]; date: string }>({
    radius: 10,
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
          <h1 className="text-2xl font-semibold">Volunteering</h1>
          <p className="text-sm text-muted-foreground">Find ways to give back nearby.</p>
        </div>
        <Filters categories={["Civic", "Environment", "Youth", "Seniors"]} onApply={setFilters} />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {filtered.map((it) => (
            <ItemCard key={it.title} {...it} imageQuery="volunteering" />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
