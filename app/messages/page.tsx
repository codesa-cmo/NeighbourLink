"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useLocalChat } from "@/hooks/use-local-chat"
import { MOCK_PEOPLE } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

type Thread = {
  peerId: string
  lastMessageAt: number
}

const ME = "me"

export default function MessagesPage() {
  const { messages, send } = useLocalChat()
  const [activePeerId, setActivePeerId] = useState<string | null>(null)
  const [text, setText] = useState("")

  // Build threads grouped by the "other" participant (peer)
  const threads = useMemo<Thread[]>(() => {
    const map = new Map<string, number>()
    for (const m of messages) {
      const peer = m.from === ME ? m.to : m.from
      const prev = map.get(peer) ?? 0
      map.set(peer, Math.max(prev, m.at))
    }
    return Array.from(map.entries())
      .map(([peerId, lastMessageAt]) => ({ peerId, lastMessageAt }))
      .sort((a, b) => b.lastMessageAt - a.lastMessageAt)
  }, [messages])

  // Pick default active thread
  const currentPeerId = activePeerId ?? threads[0]?.peerId ?? null
  const currentPeer = currentPeerId ? MOCK_PEOPLE.find((p) => p.id === currentPeerId) : undefined

  const currentConversation = useMemo(() => {
    if (!currentPeerId) return []
    return messages
      .filter((m) => (m.from === ME && m.to === currentPeerId) || (m.to === ME && m.from === currentPeerId))
      .sort((a, b) => a.at - b.at)
  }, [messages, currentPeerId])

  function onSend() {
    if (!currentPeerId || !text.trim()) return
    send(ME, currentPeerId, text.trim())
    setText("")
  }

  return (
    <main className="mx-auto max-w-5xl p-4 md:p-6">
      <header className="mb-4 flex items-center justify-between">
        <h1 className="text-pretty text-2xl font-semibold">Messages</h1>
        <Link href="/people" className="text-sm underline">
          Find people nearby
        </Link>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <aside className="rounded-md border bg-background">
          <ul className="divide-y">
            {threads.length === 0 && (
              <li className="p-4 text-sm text-muted-foreground">
                No conversations yet. Visit the People page and tap Message to start a chat.
              </li>
            )}
            {threads.map((t) => {
              const u = MOCK_PEOPLE.find((p) => p.id === t.peerId)
              return (
                <li
                  key={t.peerId}
                  className={cn(
                    "cursor-pointer p-4 hover:bg-muted/50",
                    currentPeerId === t.peerId && "bg-muted/70 font-medium",
                  )}
                  onClick={() => setActivePeerId(t.peerId)}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate">{u?.name ?? t.peerId}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {new Date(t.lastMessageAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </aside>

        <section className="rounded-md border bg-background md:col-span-2">
          {!currentPeerId ? (
            <div className="p-6 text-sm text-muted-foreground">Select a conversation</div>
          ) : (
            <div className="flex h-[60vh] flex-col">
              <div className="border-b p-4">
                <h2 className="text-lg font-semibold">{currentPeer?.name ?? currentPeerId}</h2>
                <p className="text-sm text-muted-foreground">{currentPeer ? currentPeer.tagline : "Neighbour"}</p>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                {currentConversation.map((m) => {
                  const fromSelf = m.from === ME
                  return (
                    <div
                      key={m.id}
                      className={cn(
                        "max-w-[80%] rounded-md px-3 py-2 text-sm",
                        fromSelf ? "ml-auto bg-primary text-primary-foreground" : "bg-muted",
                      )}
                    >
                      <p>{m.text}</p>
                      <p className="mt-1 text-[10px] opacity-70">{new Date(m.at).toLocaleTimeString()}</p>
                    </div>
                  )
                })}
              </div>

              <div className="border-t p-3">
                <div className="flex items-center gap-2">
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={(e) => (e.key === "Enter" ? onSend() : undefined)}
                    className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Write a message…"
                    aria-label="Write a message"
                  />
                  <button
                    onClick={onSend}
                    className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground hover:opacity-90"
                  >
                    Send
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
