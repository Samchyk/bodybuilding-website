import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { ARTICLES } from "@/lib/articles"

export function BlogPreview() {
  const featured = ARTICLES.slice(0, 4)

  return (
    <section className="border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">Blog</p>
            <h2 className="mt-4 max-w-xl font-heading text-[clamp(2rem,5vw,4rem)] font-600 uppercase leading-[0.92] tracking-tight text-balance">
              Olvasmányok a vasról
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex items-center gap-3 font-heading text-sm uppercase tracking-[0.2em] text-foreground"
          >
            <span className="border-b border-bronze pb-1 transition-colors group-hover:border-gold group-hover:text-gold">
              Összes cikk
            </span>
            <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
          </Link>
        </Reveal>

        <div className="grid gap-px overflow-hidden border border-border/60 bg-border/60 md:grid-cols-2 lg:grid-cols-4">
          {featured.map((a, i) => (
            <Reveal key={a.slug} delay={i * 70}>
              <Link
                href={`/blog/${a.slug}`}
                className="group flex h-full flex-col justify-between gap-10 bg-card p-7 transition-colors duration-500 hover:bg-secondary"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-[0.7rem] uppercase tracking-[0.24em] text-bronze">
                    {a.category}
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-600 uppercase leading-tight tracking-tight text-foreground transition-colors group-hover:text-gold">
                  {a.title}
                </h3>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
