import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

type Props = {
  title: string
  meta: string
  category: string
  distanceKm?: number
  imageQuery?: string
  description?: string
  href?: string // optional link target for the card
}

export function ItemCard({
  title,
  meta,
  category,
  distanceKm,
  imageQuery = "community+gathering",
  description,
  href, // accept href
}: Props) {
  return (
    <Card className="overflow-hidden">
      <div className="relative h-40 w-full">
        <Image
          src={`/diverse-community-gathering.png?key=001rl&height=160&width=640&query=community%20${imageQuery}`}
          alt=""
          className="object-cover"
          fill
          priority={false}
        />
      </div>
      <CardHeader className="space-y-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">
            {href ? (
              <Link href={href} className="hover:underline" aria-label={`Open ${title}`}>
                {title}
              </Link>
            ) : (
              title
            )}
          </CardTitle>
          <Badge variant="outline">{category}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          {meta}
          {distanceKm != null ? ` • ${distanceKm} km` : ""}
        </p>
      </CardHeader>
      {description ? (
        <CardContent>
          <p className="text-sm text-muted-foreground text-pretty">{description}</p>
        </CardContent>
      ) : null}
    </Card>
  )
}
