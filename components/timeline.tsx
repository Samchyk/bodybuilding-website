import { Reveal } from "@/components/reveal"

export type TimelineEntry = {
  era: string
  title: string
  text: string
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <div className="mx-auto max-w-[1600px] px-5 py-10 sm:px-8 md:py-16 lg:px-12">
      <ol className="relative border-l border-border/60 pl-6 sm:pl-10">
        {entries.map((e, i) => (
          <li key={i} className="relative pb-14 last:pb-0">
            <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full border border-bronze bg-background sm:-left-[11px]" />
            <Reveal variant="left">
              <div className="grid gap-3 md:grid-cols-12 md:items-baseline md:gap-8">
                <span className="font-heading text-sm uppercase tracking-[0.22em] text-bronze md:col-span-3">
                  {e.era}
                </span>
                <div className="md:col-span-9">
                  <h3 className="font-heading text-[clamp(1.4rem,3vw,2.2rem)] font-600 uppercase leading-tight tracking-tight text-foreground">
                    {e.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">{e.text}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  )
}
