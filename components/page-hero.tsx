"use client"

import { useEffect, useState } from "react"

type PageHeroProps = {
  index: string
  label: string
  title: string
  intro: string
  image: string
  alt: string
}

export function PageHero({ index, label, title, intro, image, alt }: PageHeroProps) {
  const [offset, setOffset] = useState(0)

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
    <section className="relative flex min-h-[78svh] items-end overflow-hidden">
      <div
        className="absolute inset-0 will-change-transform"
        style={{ transform: `translate3d(0, ${offset * 0.3}px, 0) scale(1.12)` }}
      >
        <img src={image || "/placeholder.svg"} alt={alt} className="h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/40 to-background" />
      </div>
      <div className="bg-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-16 pt-40 sm:px-8 lg:px-12">
        <div className="flex items-center gap-4 font-heading text-xs uppercase tracking-[0.32em] text-bronze">
          <span className="font-mono">{index}</span>
          <span className="h-px w-10 bg-bronze" />
          <span>{label}</span>
        </div>
        <h1 className="mt-6 max-w-[16ch] font-heading text-[clamp(2.6rem,9vw,7rem)] font-700 uppercase leading-[0.86] tracking-tight text-balance">
          {title}
        </h1>
        <p className="mt-8 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
      </div>
    </section>
  )
}
