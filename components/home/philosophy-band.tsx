import { Reveal } from "@/components/reveal"

const PRINCIPLES = [
  { value: "01", label: "Forma", text: "A tiszta technika minden terhelés alapja." },
  { value: "02", label: "Túlterhelés", text: "A fokozatos inger hozza a fejlődést." },
  { value: "03", label: "Regeneráció", text: "Az izom a pihenés alatt épül." },
  { value: "04", label: "Következetesség", text: "A kitartás legyőzi az intenzitást." },
]

export function PhilosophyBand() {
  return (
    <section className="relative overflow-hidden border-t border-border/60 bg-secondary py-16 md:py-28">
      <div className="bg-grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">Filozófia</p>
          <h2 className="mt-5 max-w-3xl font-heading text-[clamp(2rem,5.5vw,4.5rem)] font-600 uppercase leading-[0.9] tracking-tight text-balance">
            A test a fegyelem
            <span className="text-bronze"> nyelvén beszél</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-border/50 bg-border/50 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.value} delay={i * 80}>
              <div className="flex h-full flex-col gap-8 bg-secondary p-8">
                <span className="font-heading text-5xl font-700 text-foreground/15">{p.value}</span>
                <div>
                  <h3 className="font-heading text-lg uppercase tracking-[0.16em] text-gold">{p.label}</h3>
                  <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
