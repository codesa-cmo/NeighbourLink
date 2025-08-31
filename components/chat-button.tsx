"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLocalChat } from "@/hooks/use-local-chat"
import { useRouter } from "next/navigation"

export function ChatButton({ me = "me", peerId, peerName }: { me?: string; peerId: string; peerName: string }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState("")
  const { send, conversation } = useLocalChat()
  const router = useRouter()

  const messages = useMemo(() => conversation(me, peerId), [me, peerId, conversation])

  function onSend() {
    const t = text.trim()
    if (!t) return
    send(me, peerId, t)
    setText("")
  }

  function openInbox() {
    if (messages.length === 0) {
      send(me, peerId, `Hi ${peerName}!`)
    }
    setOpen(false)
    router.push("/messages")
  }

  return (
    <>
      <Button onClick={() => setOpen(true)}>Message</Button>
      {open ? (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} aria-hidden="true" />
          <div
            role="dialog"
            aria-modal="true"
            className="fixed bottom-4 right-4 w-[min(28rem,90vw)] rounded-md border bg-background p-4 shadow-lg"
          >
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-sm font-medium">Chat with {peerName}</h2>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" onClick={openInbox} aria-label="Open messages inbox">
                  Open inbox
                </Button>
                <Button variant="secondary" size="sm" onClick={() => setOpen(false)}>
                  Close
                </Button>
              </div>
            </div>
            <div className="max-h-64 overflow-y-auto space-y-2">
              {messages.length === 0 ? (
                <p className="text-xs text-muted-foreground">No messages yet. Say hello!</p>
              ) : (
                messages.map((m) => (
                  <div
                    key={m.id}
                    className={`max-w-[80%] rounded px-3 py-2 text-sm ${
                      m.from === "me" ? "bg-primary text-primary-foreground ml-auto" : "bg-muted"
                    }`}
                  >
                    <div className="opacity-70 text-xs mb-1">{m.from === "me" ? "You" : peerName}</div>
                    <div>{m.text}</div>
                  </div>
                ))
              )}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Input
                placeholder={`Message ${peerName}`}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSend()
                }}
              />
              <Button onClick={onSend}>Send</Button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
