"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"

export function HomeHero() {
  const [offset, setOffset] = useState(0)
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setOffset(window.scrollY))
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden">
      {/* Parallax background image */}
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset * 0.35}px, 0) scale(1.1)` }}
      >
        <img
          src="/hero-physique.png"
          alt="Drámai fényekkel megvilágított izmos hátizom, amely az erőt és a fegyelmet jelképezi"
          className="h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/40 to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/20 to-transparent" />
      </div>

      <div className="bg-grain pointer-events-none absolute inset-0" />

      {/* Floating meta */}
      <div className="absolute right-5 top-28 z-10 hidden text-right font-mono text-[0.7rem] uppercase tracking-[0.24em] text-muted-foreground sm:block lg:right-12">
        <p>Erő — Fegyelem — Forma</p>
        <p className="mt-1 text-bronze">Prémium testépítés magazin</p>
      </div>

      {/* Headline */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-20 pt-40 sm:px-8 lg:px-12">
        <p
          className="mb-6 font-heading text-xs uppercase tracking-[0.4em] text-bronze"
          style={{ transform: `translateY(${offset * -0.08}px)` }}
        >
          Magyarország — Testépítés
        </p>
        <h1 className="max-w-[15ch] font-heading text-[clamp(3rem,11vw,9.5rem)] font-700 uppercase leading-[0.84] tracking-tight text-balance">
          <span className="block">Az erő</span>
          <span className="block text-bronze">fegyelemből</span>
          <span className="block">épül</span>
        </h1>

        <div className="mt-10 flex max-w-3xl flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-pretty leading-relaxed text-muted-foreground">
            Edzéselvek, izomfejlesztés, táplálkozás és a magyar testépítés kultúrája — egy prémium,
            kizárólag oktató jellegű felületen.
          </p>
          <Link
            href="/edzeselvek"
            className="group inline-flex items-center gap-3 font-heading text-sm uppercase tracking-[0.22em] text-foreground"
          >
            <span className="border-b border-bronze pb-1 transition-colors group-hover:border-gold group-hover:text-gold">
              Fedezd fel
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.3em] text-muted-foreground">Görgess</span>
        <span className="h-10 w-px animate-pulse bg-gradient-to-b from-bronze to-transparent" />
      </div>
    </section>
  )
}
