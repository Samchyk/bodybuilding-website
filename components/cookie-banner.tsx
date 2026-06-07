"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

const STORAGE_KEY = "ht-cookie-consent"

export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (!stored) {
        const t = setTimeout(() => setVisible(true), 900)
        return () => clearTimeout(t)
      }
    } catch {
      setVisible(true)
    }
  }, [])

  const decide = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ choice, at: new Date().toISOString() }))
    } catch {
      /* ignore */
    }
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] px-4 pb-4 sm:px-6 sm:pb-6">
      <div className="mx-auto max-w-3xl border border-border/70 bg-card/95 p-6 backdrop-blur-md sm:p-8">
        <p className="font-heading text-xs uppercase tracking-[0.3em] text-bronze">Sütik</p>
        <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
          Ez az oldal sütiket használ a működéshez és a felhasználói élmény javításához. A részletekért
          olvasd el a{" "}
          <Link href="/cookie-szabalyzat" className="text-foreground underline underline-offset-4 hover:text-gold">
            cookie szabályzatot
          </Link>{" "}
          és az{" "}
          <Link href="/adatvedelem" className="text-foreground underline underline-offset-4 hover:text-gold">
            adatvédelmi tájékoztatót
          </Link>
          .
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="flex-1 bg-foreground px-6 py-3 font-heading text-xs uppercase tracking-[0.22em] text-background transition-colors hover:bg-gold"
          >
            Elfogadom
          </button>
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="flex-1 border border-border px-6 py-3 font-heading text-xs uppercase tracking-[0.22em] text-foreground transition-colors hover:border-foreground"
          >
            Csak a szükségeseket
          </button>
        </div>
      </div>
    </div>
  )
}
