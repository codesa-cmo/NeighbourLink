"use client"
import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export default function SubmitPage() {
  const [saved, setSaved] = useState(false)
  return (
    <main>
      <SiteNav />
      <section className="mx-auto w-full max-w-3xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-semibold">Submit an activity</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          Share an event, volunteering opportunity, Coffee Chat, or micro‑meetup. Keep it welcoming and specific.
        </p>

        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault()
            setSaved(true)
          }}
        >
          <div className="grid gap-2">
            <label className="text-sm font-medium">Title</label>
            <Input required name="title" placeholder="e.g., Saturday Community Cleanup" />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Category</label>
            <select name="category" className="rounded-md border bg-background p-2 text-sm">
              <option>Community</option>
              <option>Arts</option>
              <option>Sport</option>
              <option>Education</option>
              <option>Civic</option>
            </select>
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">When & where</label>
            <Input name="meta" placeholder="Sat 10:00 • Victoria Park" />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea name="description" placeholder="What should people know?" />
          </div>
          <div className="grid gap-2">
            <label className="text-sm font-medium">Location (approximate)</label>
            <Input name="approx" placeholder="Suburb or landmark (no exact addresses)" />
            <p className="text-xs text-muted-foreground">
              Privacy-first: avoid exact addresses; share general areas or public venues.
            </p>
          </div>
          <Button type="submit" className="bg-teal-600 hover:bg-teal-700">
            Submit
          </Button>
          {saved && (
            <p className={cn("text-sm", saved ? "text-teal-700" : "text-muted-foreground")}>
              Thanks! Your submission has been saved locally for now. We’ll add publishing and moderation next.
            </p>
          )}
        </form>

        <section className="mt-8 rounded-lg border p-4">
          <h2 className="mb-2 text-lg font-semibold">Respectful Dialogue Tips</h2>
          <ul className="list-disc pl-6 text-sm text-muted-foreground space-y-1">
            <li>Be specific and constructive. Avoid assumptions.</li>
            <li>Use inclusive language; welcome diverse neighbors.</li>
            <li>Focus on shared goals: safety, belonging, contribution.</li>
          </ul>
        </section>
      </section>
      <SiteFooter />
    </main>
  )
}
