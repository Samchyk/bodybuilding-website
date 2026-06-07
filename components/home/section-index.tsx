import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { SECTIONS } from "@/lib/site"

export function SectionIndex() {
  // Show the sections not already given a full FeatureRow on the home page
  const items = SECTIONS.filter((s) =>
    ["/technika", "/verseny", "/erdekessegek", "/kezdo-utmutato"].includes(s.href),
  )

  return (
    <section className="border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-heading text-[clamp(2rem,5vw,4rem)] font-600 uppercase leading-[0.92] tracking-tight text-balance">
            Tudás, ami formába önt
          </h2>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Minden téma külön, részletes oldalon él tovább. Válaszd ki, ami a leginkább foglalkoztat.
          </p>
        </Reveal>

        <div className="grid gap-px overflow-hidden border border-border/60 bg-border/60 md:grid-cols-2">
          {items.map((item, i) => (
            <Reveal key={item.href} delay={i * 80}>
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between gap-12 bg-card p-8 transition-colors duration-500 hover:bg-secondary sm:p-12"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-bronze">{item.index}</span>
                  <span className="font-heading text-sm uppercase tracking-[0.2em] text-muted-foreground transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-gold">
                    →
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-600 uppercase tracking-tight text-foreground transition-colors group-hover:text-gold sm:text-3xl">
                    {item.label}
                  </h3>
                  <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted-foreground">{item.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
