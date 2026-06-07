import Link from "next/link"
import { SECTIONS, SITE } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-border/60 bg-card">
      <div className="bg-grain pointer-events-none absolute inset-0" />

      {/* Oversized wordmark band */}
      <div className="relative overflow-hidden border-b border-border/60 py-10">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap px-6 will-change-transform">
          {Array.from({ length: 4 }).map((_, i) => (
            <span
              key={i}
              className="font-heading text-5xl font-700 uppercase tracking-tight text-foreground/[0.06] sm:text-7xl lg:text-8xl"
              aria-hidden={i > 0}
            >
              Erő — Fegyelem — Forma —
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto grid max-w-[1600px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="lg:col-span-5">
          <div className="flex flex-col leading-[0.82]">
            <span className="font-heading text-3xl font-700 uppercase tracking-tight text-foreground">
              {SITE.wordmark[0]}
            </span>
            <span className="font-heading text-3xl font-700 uppercase tracking-tight text-bronze">
              {SITE.wordmark[1]}
            </span>
          </div>
          <p className="mt-6 max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Prémium, oktató jellegű magazin a testépítésről: erő, fegyelem és forma egyetlen letisztult
            felületen. Kizárólag tájékoztató tartalom.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-8 inline-block font-mono text-sm lowercase text-bronze transition-colors hover:text-gold"
          >
            {SITE.email}
          </a>
        </div>

        <nav className="lg:col-span-4" aria-label="Tartalmi oldalak">
          <p className="font-heading text-xs uppercase tracking-[0.3em] text-muted-foreground">Tartalom</p>
          <ul className="mt-6 grid grid-cols-2 gap-x-8 gap-y-3">
            {SECTIONS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-heading text-sm uppercase tracking-[0.12em] text-foreground/80 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="lg:col-span-3" aria-label="Egyéb oldalak">
          <p className="font-heading text-xs uppercase tracking-[0.3em] text-muted-foreground">Oldal</p>
          <ul className="mt-6 flex flex-col gap-3">
            {[
              { label: "Blog", href: "/blog" },
              { label: "Rólunk", href: "/rolunk" },
              { label: "Adatvédelem", href: "/adatvedelem" },
              { label: "Cookie szabályzat", href: "/cookie-szabalyzat" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-heading text-sm uppercase tracking-[0.12em] text-foreground/80 transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="relative mx-auto flex max-w-[1600px] flex-col gap-2 border-t border-border/60 px-5 py-6 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span>
          {SITE.domain} — Minden jog fenntartva
        </span>
        <span>Oktató jellegű tartalom — nem orvosi tanács</span>
      </div>
    </footer>
  )
}
