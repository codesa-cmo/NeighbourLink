import { SiteNav } from "@/components/site-nav"
import { SiteFooter } from "@/components/site-footer"

export default function AboutPage() {
  return (
    <main>
      <SiteNav />
      <section className="mx-auto w-full max-w-3xl px-4 py-8">
        <h1 className="text-2xl font-semibold">About NeighbourLink</h1>
        <p className="mt-3 text-muted-foreground">
          NeighbourLink helps residents discover nearby opportunities to participate, connect, and contribute— without
          surveillance or invasive tracking. We aggregate public events, volunteering, and small meetups, pair them with
          respectful-dialogue tools, and provide an aggregated insights view for councils.
        </p>
      </section>
      <SiteFooter />
    </main>
  )
}
