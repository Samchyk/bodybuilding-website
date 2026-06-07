import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Reveal } from "@/components/reveal"
import { ARTICLES, getArticle } from "@/lib/articles"

type Params = { slug: string }

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return { title: "Cikk nem található" }
  return {
    title: article.title,
    description: article.excerpt,
  }
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  const related = ARTICLES.filter(
    (a) => a.category === article.category && a.slug !== article.slug,
  ).slice(0, 2)
  const fallback = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2)
  const suggestions = related.length ? related : fallback

  return (
    <main>
      <article>
        <header className="border-b border-border/60 pt-40 pb-16 md:pb-20">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
            <Reveal>
              <Link
                href="/blog"
                className="inline-flex items-center gap-3 font-heading text-xs uppercase tracking-[0.28em] text-bronze transition-colors hover:text-gold"
              >
                <span>←</span> Vissza a bloghoz
              </Link>
              <p className="mt-10 font-mono text-xs uppercase tracking-[0.28em] text-steel">
                {article.category} — {article.readingNote}
              </p>
              <h1 className="mt-5 max-w-[18ch] font-heading text-[clamp(2.2rem,6.5vw,4.8rem)] font-700 uppercase leading-[0.9] tracking-tight text-balance">
                {article.title}
              </h1>
              <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {article.excerpt}
              </p>
            </Reveal>
          </div>
        </header>

        <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 md:py-24 lg:px-12">
          {article.body.map((section, i) => (
            <Reveal key={i} className="border-t border-border/40 py-10 first:border-t-0 first:pt-0 md:py-14">
              <div className="grid gap-6 md:grid-cols-12">
                <div className="md:col-span-4">
                  <h2 className="font-heading text-[clamp(1.4rem,3vw,2.1rem)] font-600 uppercase leading-tight tracking-tight text-balance">
                    {section.heading}
                  </h2>
                </div>
                <div className="flex flex-col gap-5 md:col-span-7 md:col-start-6">
                  {section.paragraphs.map((p, j) => (
                    <p key={j} className="text-pretty text-lg leading-relaxed text-muted-foreground">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </article>

      <section className="border-t border-border/60 py-16 md:py-24">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">Tovább olvasnál</p>
            <h2 className="mt-4 font-heading text-[clamp(1.6rem,4vw,2.6rem)] font-600 uppercase leading-[0.95] tracking-tight">
              Kapcsolódó írások
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden border border-border/60 bg-border/60 sm:grid-cols-2">
            {suggestions.map((item, i) => (
              <Reveal key={item.slug} delay={i * 80}>
                <Link
                  href={`/blog/${item.slug}`}
                  className="group flex h-full flex-col justify-between gap-10 bg-card p-7 transition-colors duration-500 hover:bg-secondary"
                >
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-bronze">
                    {item.category}
                  </span>
                  <h3 className="font-heading text-xl font-600 uppercase leading-tight tracking-tight text-foreground transition-colors group-hover:text-gold text-balance">
                    {item.title}
                  </h3>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
