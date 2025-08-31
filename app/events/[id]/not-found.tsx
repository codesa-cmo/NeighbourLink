import Link from "next/link"

export default function NotFound() {
  return (
    <main className="container mx-auto max-w-2xl px-4 py-12 text-center">
      <h1 className="text-xl font-semibold">Event not found</h1>
      <p className="text-sm text-muted-foreground mt-2">The event you’re looking for may have been moved or removed.</p>
      <Link href="/events" className="inline-block mt-6 underline">
        Back to Events
      </Link>
    </main>
  )
}
