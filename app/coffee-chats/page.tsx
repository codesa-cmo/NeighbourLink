"use client"
import { useMemo, useState } from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Filters } from "@/components/filters"
import { ItemCard } from "@/components/item-card"

const items = [
  { title: "Coffee Chat: New Parents", meta: "Thu 10:00 • Corner Cafe", category: "Community", distanceKm: 0.9 },
  { title: "Coffee Chat: Small Biz Owners", meta: "Fri 08:00 • Market Lane", category: "Education", distanceKm: 1.6 },
  { title: "Coffee Chat: Gardening Tips", meta: "Sat 15:00 • Greens & Beans", category: "Community", distanceKm: 2.2 },
]

export default function CoffeeChatsPage() {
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
          <h1 className="text-2xl font-semibold">Coffee Chats</h1>
          <p className="text-sm text-muted-foreground">Casual drop-in conversations with neighbors.</p>
        </div>
        <Filters categories={["Community", "Education", "Parenting", "Hobbies"]} onApply={setFilters} />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {filtered.map((it) => (
            <ItemCard key={it.title} {...it} imageQuery="coffee%20shop" />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
