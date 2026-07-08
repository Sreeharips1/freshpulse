// ============================================================
// FreshPulse — useLiveData (placeholder hook)
// ------------------------------------------------------------
// This hook does NOT connect to anything yet. It exists so that
// when the backend is ready, we swap the body of this hook to:
//   1. Subscribe to an AWS IoT Core topic (via MQTT over WSS), or
//   2. Poll a REST/API Gateway endpoint backed by Lambda + DynamoDB
// and every dashboard page keeps working unchanged, since they
// will import `useLiveData` instead of calling mockData directly.
//
// Example of the eventual real implementation (commented):
//
// import { PubSub } from 'aws-amplify/pubsub'
// export function useLiveData(topic: string) {
//   const [data, setData] = useState<Batch[]>([])
//   useEffect(() => {
//     const sub = PubSub.subscribe(topic).subscribe({
//       next: (msg) => setData((prev) => mergeBatchUpdate(prev, msg.value)),
//       error: console.error,
//     })
//     return () => sub.unsubscribe()
//   }, [topic])
//   return data
// }
// ============================================================

import { useEffect, useState } from 'react'
import type { Batch } from '@/types'

export function useLiveData(mockGenerator: () => Batch[]) {
  const [data, setData] = useState<Batch[]>([])
  const [isLive] = useState(false) // flip to true once IoT Core is wired

  useEffect(() => {
    setData(mockGenerator())
    // TODO: replace with MQTT subscription / API polling
  }, [])

  return { data, isLive }
}
