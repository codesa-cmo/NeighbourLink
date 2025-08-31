"use client"

import useSWR from "swr"

export type ChatMessage = { id: string; from: string; to: string; text: string; at: number }
type ChatState = { messages: ChatMessage[] }

const KEY = "nl-chat"

function read(): ChatState {
  if (typeof window === "undefined") return { messages: [] }
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw)
  } catch {}
  return { messages: [] }
}

function write(state: ChatState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {}
}

export function useLocalChat() {
  const { data, mutate } = useSWR<ChatState>(KEY, read, { revalidateOnFocus: false })
  const state = data || { messages: [] }

  function send(from: string, to: string, text: string) {
    const msg = { id: crypto.randomUUID(), from, to, text, at: Date.now() }
    const next = { messages: [...state.messages, msg] }
    write(next)
    mutate(next, false)
    return msg
  }

  function conversation(a: string, b: string) {
    return (state.messages || [])
      .filter((m) => (m.from === a && m.to === b) || (m.from === b && m.to === a))
      .sort((x, y) => x.at - y.at)
  }

  return { messages: state.messages, send, conversation }
}
