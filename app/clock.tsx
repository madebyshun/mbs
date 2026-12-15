"use client"

import { useEffect, useState } from "react"

export function Clock() {
  // Empty until mounted: the page is prerendered, so a server time would always be stale.
  const [time, setTime] = useState("")

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Ho_Chi_Minh" }))
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return <time>{time && `VIETNAM ${time}`}</time>
}
