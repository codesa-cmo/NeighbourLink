export function SiteFooter() {
  return (
    <footer className="mt-12 border-t">
      <div className="mx-auto w-full max-w-6xl px-4 py-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NeighbourLink. Built for respectful, local connection.
          </p>
          <nav className="flex gap-4 text-sm">
            <a className="text-muted-foreground hover:text-foreground" href="/privacy">
              Privacy
            </a>
            <a className="text-muted-foreground hover:text-foreground" href="/terms">
              Terms
            </a>
            <a className="text-muted-foreground hover:text-foreground" href="/about">
              About
            </a>
          </nav>
        </div>
      </div>
    </footer>
  )
}
