import { Reveal } from "@/components/reveal"

export type ContentSection = {
  no: string
  title: string
  paragraphs: string[]
  points?: string[]
}

export function ContentSections({ sections }: { sections: ContentSection[] }) {
  return (
    <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
      {sections.map((s) => (
        <article key={s.no} className="grid gap-8 border-t border-border/60 py-14 md:grid-cols-12 md:py-20">
          <Reveal variant="left" className="md:col-span-4">
            <div className="flex items-baseline gap-4 md:flex-col md:items-start md:gap-6">
              <span className="font-mono text-sm text-bronze">{s.no}</span>
              <h2 className="font-heading text-[clamp(1.6rem,3.5vw,2.6rem)] font-600 uppercase leading-[0.95] tracking-tight text-balance">
                {s.title}
              </h2>
            </div>
          </Reveal>

          <Reveal className="md:col-span-8 md:col-start-5">
            <div className="flex flex-col gap-5">
              {s.paragraphs.map((p, i) => (
                <p key={i} className="max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
            {s.points && (
              <ul className="mt-8 grid gap-px overflow-hidden border border-border/60 bg-border/60 sm:grid-cols-2">
                {s.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-3 bg-card p-5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold" />
                    <span className="text-pretty leading-relaxed text-foreground/85">{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </article>
      ))}
    </div>
  )
}
