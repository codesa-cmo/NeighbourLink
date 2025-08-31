"use client"
import { useState } from "react"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type Props = {
  onApply?: (state: { radius: number; categories: string[]; date: string }) => void
  categories?: string[]
}

const defaultCategories = ["Community", "Arts", "Sport", "Education", "Civic"]

export function Filters({ onApply, categories = defaultCategories }: Props) {
  const [radius, setRadius] = useState(5)
  const [selected, setSelected] = useState<string[]>([])
  const [date, setDate] = useState("anytime")

  return (
    <section aria-label="Filters" className="rounded-lg border p-4">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <label className="text-sm font-medium">Radius</label>
          <Slider defaultValue={[radius]} max={25} min={1} step={1} onValueChange={(v) => setRadius(v[0] ?? 5)} />
          <p className="text-xs text-muted-foreground">{radius} km</p>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Categories</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => {
              const active = selected.includes(c)
              return (
                <button
                  key={c}
                  onClick={() => setSelected((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]))}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs transition-colors",
                    active ? "bg-teal-600 text-white border-teal-700" : "hover:bg-muted",
                  )}
                  aria-pressed={active}
                >
                  {c}
                </button>
              )
            })}
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium">Date</label>
          <select
            className="w-full rounded-md border bg-background p-2 text-sm"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          >
            <option value="anytime">Anytime</option>
            <option value="today">Today</option>
            <option value="weekend">This weekend</option>
            <option value="week">This week</option>
          </select>
        </div>
      </div>
      <div className="mt-4 flex justify-end">
        <Button onClick={() => onApply?.({ radius, categories: selected, date })}>Apply filters</Button>
      </div>
    </section>
  )
}
