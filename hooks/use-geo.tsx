"use client"

import { useCallback, useEffect, useState } from "react"
import type { LatLng } from "@/lib/geo"
import { roundLatLng } from "@/lib/geo"

type GeoStatus = "idle" | "prompt" | "granted" | "denied" | "unsupported" | "error"

const FALLBACK_ADELAIDE: LatLng = { lat: -34.9285, lng: 138.6007 }

export function useGeo(autoRequest = true) {
  const [coords, setCoords] = useState<LatLng | null>(null)
  const [status, setStatus] = useState<GeoStatus>("idle")
  const [error, setError] = useState<string | null>(null)

  const request = useCallback(() => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) {
      setStatus("unsupported")
      return
    }
    setStatus("prompt")
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = roundLatLng({ lat: pos.coords.latitude, lng: pos.coords.longitude }, 3)
        setCoords(next)
        setStatus("granted")
      },
      (err) => {
        setError(err.message)
        setStatus(err.code === 1 ? "denied" : "error") // 1: PERMISSION_DENIED
      },
      { enableHighAccuracy: false, maximumAge: 5 * 60 * 1000, timeout: 8000 },
    )
  }, [])

  useEffect(() => {
    if (autoRequest) request()
  }, [autoRequest, request])

  const useFallback = useCallback(() => {
    setCoords(FALLBACK_ADELAIDE)
    setStatus("granted")
  }, [])

  return { coords, status, error, request, useFallback }
}
