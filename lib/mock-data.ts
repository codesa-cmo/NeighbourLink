export type LatLng = { lat: number; lng: number }

export function haversineKm(a: LatLng, b: LatLng) {
  const toRad = (n: number) => (n * Math.PI) / 180
  const R = 6371
  const dLat = toRad(b.lat - a.lat)
  const dLon = toRad(b.lng - a.lng)
  const lat1 = toRad(a.lat)
  const lat2 = toRad(b.lat)
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  return 2 * R * Math.asin(Math.sqrt(h))
}

export const CITY_COORDS: Record<string, LatLng> = {
  adelaide: { lat: -34.9285, lng: 138.6007 },
  sydney: { lat: -33.8688, lng: 151.2093 },
  melbourne: { lat: -37.8136, lng: 144.9631 },
  brisbane: { lat: -27.4698, lng: 153.0251 },
  perth: { lat: -31.9523, lng: 115.8613 },
}

export function tryParseLocation(input: string): LatLng | null {
  if (!input) return null
  const key = input.trim().toLowerCase()
  if (CITY_COORDS[key]) return CITY_COORDS[key]
  const parts = key.split(",").map((s) => s.trim())
  if (parts.length === 2) {
    const lat = Number(parts[0])
    const lng = Number(parts[1])
    if (Number.isFinite(lat) && Number.isFinite(lng)) return { lat, lng }
  }
  return null
}

export type Listing = {
  id: string
  title: string
  type: "event" | "volunteer" | "coffee" | "meetup"
  starts_at?: string
  category?: string
  coord: LatLng
  description?: string
}

export type Person = {
  id: string
  name: string
  tagline: string
  interests: string[]
  coord: LatLng
}

export const MOCK_LISTINGS: Listing[] = [
  {
    id: "e1",
    title: "Community Clean-Up at Riverbank",
    type: "event",
    starts_at: new Date(Date.now() + 86400000).toISOString(),
    category: "Environment",
    coord: { lat: -34.9305, lng: 138.605 },
    description: "Join neighbours to clean and beautify the riverbank trail.",
  },
  {
    id: "v1",
    title: "Food Pantry Volunteers Needed",
    type: "volunteer",
    starts_at: new Date(Date.now() + 2 * 86400000).toISOString(),
    category: "Community Care",
    coord: { lat: -34.9202, lng: 138.62 },
  },
  {
    id: "c1",
    title: "Coffee Chat: Product Design",
    type: "coffee",
    starts_at: new Date(Date.now() + 3 * 86400000).toISOString(),
    category: "Design",
    coord: { lat: -34.927, lng: 138.58 },
    description: "Casual chats for people who enjoy design and UX.",
  },
  {
    id: "m1",
    title: "Micro‑Meetup: Parkrun Buddies",
    type: "meetup",
    starts_at: new Date(Date.now() + 4 * 86400000).toISOString(),
    category: "Fitness",
    coord: { lat: -34.95, lng: 138.6 },
  },
]

export const MOCK_PEOPLE: Person[] = [
  {
    id: "p1",
    name: "Alex Johnson",
    tagline: "Urban gardener and weekend hiker",
    interests: ["Environment", "Gardening", "Coffee"],
    coord: { lat: -34.9292, lng: 138.602 },
  },
  {
    id: "p2",
    name: "Priya Singh",
    tagline: "Community theatre and arts",
    interests: ["Arts", "Volunteering", "Coffee"],
    coord: { lat: -34.921, lng: 138.61 },
  },
  {
    id: "p3",
    name: "Tom Nguyen",
    tagline: "Runner and open‑source contributor",
    interests: ["Fitness", "Tech", "Meetups"],
    coord: { lat: -34.94, lng: 138.59 },
  },
  {
    id: "p4",
    name: "Sara Lee",
    tagline: "Barista and latte art learner",
    interests: ["Coffee", "Design"],
    coord: { lat: -34.935, lng: 138.63 },
  },
]
