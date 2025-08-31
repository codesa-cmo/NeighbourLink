"use client"
import { useMemo, useState } from "react"
import { Filters } from "@/components/filters"
import { ItemCard } from "@/components/item-card"
import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { useGeo } from "@/hooks/use-geo"
import type { LatLng } from "@/lib/geo"
import { haversineKm } from "@/lib/geo"
import { useListingsNearby } from "@/hooks/use-listings"
import { MOCK_LISTINGS } from "@/lib/mock-data"
import { useImportedListings } from "@/hooks/use-imported-listings"

type EItem = {
  title: string
  meta: string
  category: string
  point: LatLng
  id?: string // id for linking
  description?: string
}

const eventsData: EItem[] = MOCK_LISTINGS.filter((l) => l.type === "event").map((l) => {
  const when = l.starts_at
    ? new Date(l.starts_at).toLocaleString(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" })
    : "Soon"
  return {
    id: l.id,
    title: l.title,
    meta: `${when} • Nearby`,
    category: l.category || "Community",
    point: l.coord as LatLng,
    description: l.description,
  }
})

export default function EventsPage() {
  const { coords, status, request, useFallback } = useGeo(true)
  const [filters, setFilters] = useState<{ radius: number; categories: string[]; date: string }>({
    radius: 5,
    categories: [],
    date: "anytime",
  })

  const center = coords ?? { lat: -34.9285, lng: 138.6007 }
  const { items: liveItems } = useListingsNearby({
    lat: center.lat,
    lng: center.lng,
    radiusKm: filters.radius || 5,
    type: "event",
  })

  const { items: importedAll } = useImportedListings()

  const importedEvents = useMemo(() => {
    return (importedAll || [])
      .filter((r) => typeof r.latitude === "number" && typeof r.longitude === "number")
      .map((r) => {
        const when = r.starts_at
          ? new Date(r.starts_at).toLocaleString(undefined, { weekday: "short", hour: "2-digit", minute: "2-digit" })
          : "Soon"
        return {
          id: r.id, // stable id for linking
          title: r.title || "Untitled",
          meta: `${when} • ${r.source || "Imported"}`,
          category: r.type === "venue" ? "Venue" : "Community",
          point: { lat: Number(r.latitude), lng: Number(r.longitude) } as LatLng,
          description: r.description,
        }
      })
  }, [importedAll])

  const filtered = useMemo(() => {
    const base = [...eventsData, ...importedEvents]
    const withDistance = base.map((it) => ({
      ...it,
      distanceKm: coords ? Math.round(haversineKm(coords, it.point) * 10) / 10 : undefined,
    }))
    const byCategory = filters.categories.length
      ? withDistance.filter((x) => filters.categories.includes(x.category))
      : withDistance
    const byRadius =
      coords && filters.radius
        ? byCategory.filter((x) => (x.distanceKm ?? Number.POSITIVE_INFINITY) <= filters.radius)
        : byCategory
    return byRadius.sort((a, b) => (a.distanceKm ?? 1e9) - (b.distanceKm ?? 1e9))
  }, [coords, filters, importedEvents])

  function mapLiveToCards() {
    return (liveItems || []).map((l) => {
      const distanceKm = typeof l.distance_m === "number" ? Math.round((l.distance_m / 1000) * 10) / 10 : undefined
      const when = l.starts_at ? new Date(l.starts_at).toLocaleString(undefined, { weekday: "short" }) : "Soon"
      const place = l.location_text || "Nearby"
      return {
        title: l.title,
        meta: `${when} • ${place}`,
        category: l.category || "Community",
        distanceKm,
      }
    })
  }

  const renderItems = (liveItems?.length ?? 0) > 0 ? mapLiveToCards() : filtered

  return (
    <main>
      <SiteNav />
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Events</h1>
          <p className="text-sm text-muted-foreground">
            Discover what’s happening around you. Location status: {status}
          </p>
          <div className="mt-2 flex gap-2">
            <button className="rounded border px-2 py-1 text-xs" onClick={request}>
              Request location
            </button>
            <button className="rounded border px-2 py-1 text-xs" onClick={useFallback}>
              Use city center
            </button>
          </div>
        </div>
        <Filters onApply={setFilters} />
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {renderItems.map((it: any) => (
            <ItemCard
              key={it.id ?? it.title}
              title={it.title}
              meta={it.meta}
              category={it.category}
              distanceKm={it.distanceKm}
              description={it.description}
              href={it.id ? `/events/${it.id}` : undefined} // link to detail page when we have an id
            />
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
