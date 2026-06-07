import { Reveal } from "@/components/reveal"

export type LegalBlock = { heading: string; paragraphs: string[]; list?: string[] }

export function LegalPage({
  label,
  title,
  updated,
  intro,
  blocks,
}: {
  label: string
  title: string
  updated: string
  intro: string
  blocks: LegalBlock[]
}) {
  return (
    <main>
      <header className="border-b border-border/60 pt-40 pb-14 md:pb-20">
        <div className="mx-auto max-w-[1000px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-bronze">{label}</p>
            <h1 className="mt-5 font-heading text-[clamp(2.2rem,6vw,4.4rem)] font-700 uppercase leading-[0.9] tracking-tight text-balance">
              {title}
            </h1>
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{intro}</p>
            <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-steel">
              Utolsó frissítés: {updated}
            </p>
          </Reveal>
        </div>
      </header>

      <div className="mx-auto max-w-[1000px] px-5 py-14 sm:px-8 md:py-20 lg:px-12">
        {blocks.map((block, i) => (
          <Reveal key={i} className="border-t border-border/40 py-8 first:border-t-0 first:pt-0 md:py-10">
            <h2 className="font-heading text-[clamp(1.3rem,3vw,2rem)] font-600 uppercase leading-tight tracking-tight text-balance">
              {block.heading}
            </h2>
            <div className="mt-5 flex flex-col gap-4">
              {block.paragraphs.map((p, j) => (
                <p key={j} className="text-pretty leading-relaxed text-muted-foreground">
                  {p}
                </p>
              ))}
            </div>
            {block.list && (
              <ul className="mt-5 flex flex-col gap-3">
                {block.list.map((item, j) => (
                  <li key={j} className="flex items-start gap-3 leading-relaxed text-foreground/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                    <span className="text-pretty">{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        ))}
      </div>
    </main>
  )
}
