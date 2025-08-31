"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const links = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/volunteering", label: "Volunteering" },
  { href: "/coffee-chats", label: "Coffee Chats" },
  { href: "/people", label: "People" },
  { href: "/messages", label: "Messages" }, // added
  { href: "/micro-meetups", label: "Micro‑Meetups" },
  { href: "/datasets", label: "Datasets" },
  { href: "/submit", label: "Submit" },
]

export function SiteNav() {
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto w-full max-w-6xl px-4">
        <div className="flex h-14 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-md bg-teal-600" aria-hidden="true" />
            <span className="text-sm font-semibold tracking-tight">NeighbourLink</span>
          </Link>
          <nav className="hidden md:flex items-center gap-4">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "text-sm text-muted-foreground hover:text-foreground transition-colors",
                  pathname === l.href && "text-foreground font-medium",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="md:hidden">
            {/* simple overflow menu placeholder */}
            <details>
              <summary className="cursor-pointer text-sm text-muted-foreground">Menu</summary>
              <div className="mt-2 flex flex-col gap-2 p-3 border rounded-md bg-background">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={cn(
                      "text-sm text-muted-foreground hover:text-foreground",
                      pathname === l.href && "text-foreground font-medium",
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            </details>
          </div>
        </div>
      </div>
    </header>
  )
}
