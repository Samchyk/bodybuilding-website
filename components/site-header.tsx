"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { SECTIONS, SITE } from "@/lib/site"

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className="group inline-flex flex-col leading-[0.82] tracking-[0.02em]"
      aria-label={`${SITE.name} — kezdőlap`}
    >
      <span className="font-heading text-[0.72rem] font-700 uppercase tracking-[0.32em] text-foreground transition-colors group-hover:text-gold sm:text-xs">
        Hungary
      </span>
      <span className="font-heading text-[0.72rem] font-700 uppercase tracking-[0.18em] text-bronze transition-colors group-hover:text-gold sm:text-xs">
        Testépítés
      </span>
    </Link>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        scrolled && !open ? "bg-background/80 backdrop-blur-md" : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-5 sm:px-8 lg:px-12">
        <Wordmark />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Fő navigáció">
          {SECTIONS.slice(0, 4).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group relative font-heading text-xs uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
          <Link
            href="/blog"
            className="group relative font-heading text-xs uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Blog
            <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="group flex items-center gap-3 font-heading text-xs uppercase tracking-[0.24em] text-foreground"
          aria-expanded={open}
          aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
        >
          <span className="hidden sm:inline">{open ? "Bezár" : "Menü"}</span>
          <span className="relative flex h-4 w-6 flex-col justify-between">
            <span
              className={cn(
                "h-px w-full bg-foreground transition-transform duration-300",
                open && "translate-y-[7px] rotate-45",
              )}
            />
            <span className={cn("h-px w-full bg-foreground transition-opacity duration-300", open && "opacity-0")} />
            <span
              className={cn(
                "h-px w-full bg-foreground transition-transform duration-300",
                open && "-translate-y-[7px] -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      {/* Immersive overlay menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-background transition-[opacity,visibility] duration-500",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="bg-grain pointer-events-none absolute inset-0" />
        <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pb-12 pt-28 sm:px-8 lg:px-12">
          <p className="font-heading text-[0.7rem] uppercase tracking-[0.4em] text-muted-foreground">
            Tartalom — {SITE.domain}
          </p>
          <div className="mt-8 grid flex-1 content-start gap-x-12 gap-y-1 overflow-y-auto md:grid-cols-2">
            {SECTIONS.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-4 border-b border-border/60 py-4 transition-colors hover:border-gold/60"
                style={{
                  transitionDelay: open ? `${120 + i * 45}ms` : "0ms",
                  transform: open ? "translateY(0)" : "translateY(20px)",
                  opacity: open ? 1 : 0,
                  transition: "transform 0.6s cubic-bezier(0.16,1,0.3,1), opacity 0.6s ease, border-color 0.3s",
                }}
              >
                <span className="font-mono text-xs text-bronze">{item.index}</span>
                <span className="font-heading text-2xl font-600 uppercase tracking-tight text-foreground transition-colors group-hover:text-gold sm:text-3xl">
                  {item.label}
                </span>
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-col gap-4 border-t border-border/60 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-x-8 gap-y-2 font-heading text-xs uppercase tracking-[0.22em]">
              <Link href="/blog" className="text-muted-foreground transition-colors hover:text-foreground">
                Blog
              </Link>
              <Link href="/rolunk" className="text-muted-foreground transition-colors hover:text-foreground">
                Rólunk
              </Link>
              <Link href="/adatvedelem" className="text-muted-foreground transition-colors hover:text-foreground">
                Adatvédelem
              </Link>
              <Link href="/cookie-szabalyzat" className="text-muted-foreground transition-colors hover:text-foreground">
                Cookie szabályzat
              </Link>
            </div>
            <a
              href={`mailto:${SITE.email}`}
              className="font-mono text-xs lowercase tracking-wide text-bronze transition-colors hover:text-gold"
            >
              {SITE.email}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
