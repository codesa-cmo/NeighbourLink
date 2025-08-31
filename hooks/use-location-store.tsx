"use client"

import useSWR from "swr"

export type LatLng = { lat: number; lng: number }
type LocationState = { coord: LatLng; label: string } | null

const KEY = "nl-location"

function read(): LocationState {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return null
}

function write(v: LocationState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(v))
  } catch {}
}

export function useLocationStore() {
  const { data, mutate } = useSWR<LocationState>(KEY, read, { revalidateOnFocus: false })
  function setLocation(next: LocationState) {
    write(next)
    mutate(next, false)
  }
  return { location: data, setLocation }
}
