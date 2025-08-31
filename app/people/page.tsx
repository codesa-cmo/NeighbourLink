"use client"

import { useMemo } from "react"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { LocationSearch } from "@/components/location-search"
import { ChatButton } from "@/components/chat-button"
import { useLocationStore } from "@/hooks/use-location-store"
import { haversineKm } from "@/lib/geo"
import type { LatLng } from "@/lib/geo"

type Person = {
  id: string
  name: string
  tagline: string
  interests: string[]
  point: LatLng
}

const PEOPLE: Person[] = [
  {
    id: "p1",
    name: "Alex Johnson",
    tagline: "Urban gardener and weekend hiker",
    interests: ["Environment", "Coffee"],
    point: { lat: -34.9292, lng: 138.602 },
  },
  {
    id: "p2",
    name: "Priya Singh",
    tagline: "Community theatre and arts",
    interests: ["Arts", "Volunteering"],
    point: { lat: -34.921, lng: 138.61 },
  },
  {
    id: "p3",
    name: "Tom Nguyen",
    tagline: "Runner and open‑source contributor",
    interests: ["Fitness", "Tech"],
    point: { lat: -34.94, lng: 138.59 },
  },
  {
    id: "p4",
    name: "Sara Lee",
    tagline: "Barista and latte art learner",
    interests: ["Coffee", "Design"],
    point: { lat: -34.935, lng: 138.63 },
  },
]

export default function PeoplePage() {
  const { location } = useLocationStore()
  const { toast } = useToast()

  const center = location?.coord || { lat: -34.9285, lng: 138.6007 } // default Adelaide CBD
  const items = useMemo(() => {
    return PEOPLE.map((p) => ({ p, d: Math.round(haversineKm(center, p.point) * 10) / 10 })).sort((a, b) => a.d - b.d)
  }, [center])

  return (
    <main>
      <SiteNav />
      <section className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="mb-4 space-y-2">
          <h1 className="text-2xl font-semibold">People near you</h1>
          <p className="text-sm text-muted-foreground">
            Search a location to find neighbours and start a conversation.
          </p>
          <LocationSearch />
          {location?.label ? <p className="text-xs text-muted-foreground">Filtering by: {location.label}</p> : null}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {items.map(({ p, d }) => (
            <Card key={p.id}>
              <CardHeader>
                <CardTitle className="text-pretty">{p.name}</CardTitle>
                <CardDescription>{p.tagline}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-between gap-3">
                <div className="text-sm text-muted-foreground">~{d.toFixed(1)} km away</div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="secondary"
                    onClick={() =>
                      toast({ title: "Connection requested", description: `We notified ${p.name} (demo)` })
                    }
                  >
                    Connect
                  </Button>
                  <ChatButton peerId={p.id} peerName={p.name} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
