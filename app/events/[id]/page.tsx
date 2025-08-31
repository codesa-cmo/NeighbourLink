import { notFound } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChatButton } from "@/components/chat-button"
import { MOCK_LISTINGS, MOCK_PEOPLE } from "@/lib/mock-data"
import { haversineKm } from "@/lib/geo"

export default function EventDetailsPage({ params }: { params: { id: string } }) {
  const event = MOCK_LISTINGS.find((e) => e.id === params.id && e.type === "event")
  if (!event) return notFound()

  // Pick an "organizer" as the nearest person to the event
  const withDistances = MOCK_PEOPLE.map((p) => ({
    ...p,
    distanceKm: Math.round(haversineKm(event.coord as any, p.coord as any) * 10) / 10,
  })).sort((a, b) => (a.distanceKm ?? 1e9) - (b.distanceKm ?? 1e9))

  const organizer = withDistances[0]
  const attendees = withDistances.slice(1, 6) // show a few nearby people as "attendees"

  const when = event.starts_at
    ? new Date(event.starts_at).toLocaleString(undefined, {
        weekday: "long",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Soon"

  return (
    <main className="container mx-auto max-w-2xl px-4 py-8">
      <Link href="/events" className="text-sm text-muted-foreground hover:underline">
        {"← Back to Events"}
      </Link>

      <article className="mt-4 space-y-6">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold text-pretty">{event.title}</h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Badge variant="secondary">{event.category || "Community"}</Badge>
            <span aria-hidden="true">•</span>
            <time dateTime={event.starts_at}>{when}</time>
            <span aria-hidden="true">•</span>
            <span>Approx. location near you</span>
          </div>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>About this event</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm leading-relaxed">
              {event.description || "Local community gathering. Come along and meet neighbours."}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How to connect</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <ul className="list-disc pl-5 space-y-2">
              <li>Message the organizer to introduce yourself and ask any questions before attending.</li>
              <li>
                Say hello to people with similar interests. You can also find{" "}
                <Link href="/people" className="underline">
                  neighbours nearby
                </Link>{" "}
                and start a friendly chat.
              </li>
              <li>Arrive a few minutes early and look for the meetup sign so it’s easy to find the group.</li>
              <li>Be respectful and welcoming — NeighbourLink encourages inclusive, kind conversations.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Connect with people</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {organizer ? (
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-medium">Organizer: {organizer.name}</p>
                  <p className="text-sm text-muted-foreground truncate">
                    Lives ~{organizer.distanceKm} km away • {organizer.tagline}
                  </p>
                </div>
                <ChatButton peerId={organizer.id} peerName={organizer.name} />
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Organizer details will be available after RSVP.</p>
            )}

            <div className="space-y-2">
              <p className="font-medium">Nearby attendees</p>
              {attendees.length ? (
                <ul className="space-y-2">
                  {attendees.map((a) => (
                    <li key={a.id} className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <p className="truncate">{a.name}</p>
                        <p className="text-sm text-muted-foreground truncate">
                          ~{a.distanceKm} km • {a.tagline}
                        </p>
                      </div>
                      <ChatButton peerId={a.id} peerName={a.name} />
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No attendees yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </article>
    </main>
  )
}
