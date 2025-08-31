"use client"

import useSWR from "swr"

type ListingType = "event" | "volunteer" | "coffee" | "meetup"

export type NearbyListing = {
  id: string
  title: string
  description: string | null
  type: ListingType
  category: string | null
  org_name: string | null
  location_text: string | null
  url: string | null
  source: string | null
  starts_at: string | null
  ends_at: string | null
  lat: number
  lng: number
  distance_m: number
}

const fetcher = (url: string) => fetch(url).then((r) => r.json())

export function useListingsNearby(params: { lat: number; lng: number; radiusKm?: number; type?: ListingType | null }) {
  const { lat, lng, radiusKm = 5, type = null } = params
  const qs = new URLSearchParams({
    lat: String(lat),
    lng: String(lng),
    radiusKm: String(radiusKm),
    ...(type ? { type } : {}),
  }).toString()

  const { data, error, isLoading, mutate } = useSWR<{ items: NearbyListing[] }>(`/api/listings?${qs}`, fetcher, {
    revalidateOnFocus: false,
  })

  return {
    items: data?.items ?? [],
    isLoading,
    error,
    refresh: mutate,
  }
}
