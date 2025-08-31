"use client"

import type React from "react"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useLocationStore } from "@/hooks/use-location-store"
import { useToast } from "@/hooks/use-toast"

const CITY_COORDS: Record<string, { lat: number; lng: number }> = {
  adelaide: { lat: -34.9285, lng: 138.6007 },
  sydney: { lat: -33.8688, lng: 151.2093 },
  melbourne: { lat: -37.8136, lng: 144.9631 },
  brisbane: { lat: -27.4698, lng: 153.0251 },
  perth: { lat: -31.9523, lng: 115.8613 },
}

function tryParseLocation(input: string) {
  if (!input) return null
  const key = input.trim().toLowerCase()
  if (CITY_COORDS[key]) return { coord: CITY_COORDS[key], label: key[0].toUpperCase() + key.slice(1) }
  const parts = key.split(",").map((s) => s.trim())
  if (parts.length === 2) {
    const lat = Number(parts[0])
    const lng = Number(parts[1])
    if (Number.isFinite(lat) && Number.isFinite(lng)) return { coord: { lat, lng }, label: input.trim() }
  }
  return null
}

export function LocationSearch({ className }: { className?: string }) {
  const [value, setValue] = useState("")
  const { setLocation } = useLocationStore()
  const { toast } = useToast()

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const res = tryParseLocation(value)
    if (res) {
      setLocation(res)
      toast({ title: "Location set", description: `Filtering by ${res.label}` })
    } else {
      toast({
        title: "Could not find that place",
        description: "Try a known city (e.g., Adelaide) or 'lat,lng'.",
        variant: "destructive",
      })
    }
  }

  return (
    <form onSubmit={onSubmit} className={className}>
      <div className="flex items-center gap-2">
        <Input
          placeholder="Search location (e.g., Adelaide or -34.93,138.60)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Button type="submit">Search</Button>
        <Button type="button" variant="secondary" onClick={() => setValue("Adelaide")}>
          Adelaide
        </Button>
      </div>
    </form>
  )
}
