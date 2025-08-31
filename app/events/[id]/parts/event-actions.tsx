"use client"

import { Button } from "@/components/ui/button"
import { useLocalChat } from "@/hooks/use-local-chat"

export default function EventActions({
  eventId,
  targetUserId,
  targetName,
  action,
}: {
  eventId: string
  targetUserId: string
  targetName: string
  action: "organizer" | "attendee"
}) {
  const { openThread } = useLocalChat()

  function handleMessage() {
    // thread key combines event + target user to keep chats separate per event
    const threadKey = `event:${eventId}:user:${targetUserId}`
    openThread(threadKey, { title: `Chat with ${targetName}`, participants: [targetUserId] })
  }

  return (
    <Button onClick={handleMessage} aria-label={`Message ${action} ${targetName}`}>
      Message {action === "organizer" ? "Organizer" : targetName}
    </Button>
  )
}
