import { NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

export async function GET(req: Request) {
  const url = new URL(req.url)
  const lat = Number.parseFloat(url.searchParams.get("lat") || "")
  const lng = Number.parseFloat(url.searchParams.get("lng") || "")
  const radiusKm = Number.parseFloat(url.searchParams.get("radiusKm") || "5")
  const type = url.searchParams.get("type") as "event" | "volunteer" | "coffee" | "meetup" | null

  if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
    return NextResponse.json({ error: "lat and lng are required query params" }, { status: 400 })
  }

  const supabase = getSupabaseServerClient()
  const { data, error } = await supabase.rpc("listings_nearby", {
    in_lat: lat,
    in_lng: lng,
    in_radius_km: Number.isFinite(radiusKm) ? radiusKm : 5,
    in_type: type ?? null,
  })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ items: data ?? [] })
}
