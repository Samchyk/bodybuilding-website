import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { ARTICLES } from "@/lib/articles"

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Oktató jellegű cikkek a testépítés alapjairól: edzés, technika, táplálkozás, regeneráció és mentalitás — rendszeresen bővülő gyűjtemény.",
}

export default function BlogPage() {
  const [lead, ...rest] = ARTICLES

  return (
    <main>
      <PageHero
        index="—"
        label="Blog"
        title="Írások a vasról"
        intro="Rövid, oktató jellegű olvasmányok a testépítés alapjairól — az edzéstől a táplálkozásig, a technikától a mentalitásig. A tartalom általános tájékoztató, nem személyre szabott tanács."
        image="/training-principles.png"
        alt="Vaslemezekkel megpakolt rúd egy matt acél állványon"
      />

      <section className="border-t border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <Link
              href={`/blog/${lead.slug}`}
              className="group grid gap-8 border border-border/60 bg-card p-8 transition-colors duration-500 hover:bg-secondary md:grid-cols-12 md:p-12"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-xs uppercase tracking-[0.28em] text-bronze">
                  Kiemelt — {lead.category}
                </span>
              </div>
              <div className="md:col-span-9">
                <h2 className="font-heading text-[clamp(1.9rem,5vw,3.4rem)] font-600 uppercase leading-[0.95] tracking-tight text-foreground transition-colors group-hover:text-gold text-balance">
                  {lead.title}
                </h2>
                <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                  {lead.excerpt}
                </p>
                <span className="mt-8 inline-flex items-center gap-3 font-heading text-sm uppercase tracking-[0.2em] text-foreground">
                  Olvasás
                  <span className="h-px w-10 bg-gold transition-all duration-300 group-hover:w-16" />
                </span>
              </div>
            </Link>
          </Reveal>

          <div className="mt-px grid gap-px overflow-hidden border border-border/60 bg-border/60 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((article, i) => (
              <Reveal key={article.slug} delay={(i % 3) * 80}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="group flex h-full flex-col justify-between gap-10 bg-card p-7 transition-colors duration-500 hover:bg-secondary"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.24em] text-bronze">
                      {article.category}
                    </span>
                    <span className="font-heading text-sm text-muted-foreground transition-transform duration-300 group-hover:translate-x-1.5 group-hover:text-gold">
                      →
                    </span>
                  </div>
                  <div>
                    <h3 className="font-heading text-xl font-600 uppercase leading-tight tracking-tight text-foreground transition-colors group-hover:text-gold text-balance">
                      {article.title}
                    </h3>
                    <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{article.excerpt}</p>
                    <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-steel">
                      {article.readingNote}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
