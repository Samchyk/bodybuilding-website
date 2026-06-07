import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { SECTIONS } from "@/lib/site"

export function MoreTopics({ currentHref }: { currentHref: string }) {
  const others = SECTIONS.filter((s) => s.href !== currentHref).slice(0, 3)

  return (
    <section className="border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">Tovább</p>
          <h2 className="mt-4 font-heading text-[clamp(1.8rem,4.5vw,3.2rem)] font-600 uppercase leading-[0.95] tracking-tight">
            Kapcsolódó témák
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-px overflow-hidden border border-border/60 bg-border/60 md:grid-cols-3">
          {others.map((item, i) => (
            <Reveal key={item.href} delay={i * 80}>
              <Link
                href={item.href}
                className="group flex h-full flex-col justify-between gap-12 bg-card p-8 transition-colors duration-500 hover:bg-secondary"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-bronze">{item.index}</span>
                  <span className="font-heading text-sm uppercase text-muted-foreground transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-gold">
                    →
                  </span>
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-600 uppercase tracking-tight text-foreground transition-colors group-hover:text-gold">
                    {item.label}
                  </h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{item.excerpt}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
