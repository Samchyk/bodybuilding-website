import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContactForm } from "@/components/contact-form"
import { Reveal } from "@/components/reveal"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Rólunk",
  description:
    "A Hungary Testépítés egy oktató jellegű magazin az erő, a fegyelem és a forma kultúrájáról. Ismerd meg a küldetésünket, és vedd fel velünk a kapcsolatot.",
}

export default function RolunkPage() {
  return (
    <main>
      <PageHero
        index="—"
        label="Rólunk"
        title="Az erő kultúrája"
        intro="A Hungary Testépítés egy független, oktató jellegű magazin a vassport világáról. Hiszünk abban, hogy a tudás, a türelem és a fegyelem mindenki számára elérhetővé teszi a fejlődést."
        image="/hero-physique.png"
        alt="Izmos hát és váll drámai, oldalsó megvilágításban"
      />

      <section className="border-t border-border/60 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 md:grid-cols-12 lg:px-12">
          <Reveal variant="left" className="md:col-span-5">
            <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">Küldetésünk</p>
            <h2 className="mt-4 font-heading text-[clamp(1.8rem,4.5vw,3rem)] font-600 uppercase leading-[0.95] tracking-tight text-balance">
              Tiszta tudás, felesleges zaj nélkül
            </h2>
          </Reveal>
          <Reveal className="flex flex-col gap-5 md:col-span-6 md:col-start-7">
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              A testépítés körül rengeteg féligazság és divathullám kering. Mi a letisztult, időtálló
              alapokra koncentrálunk: a következetes edzésre, a tudatos táplálkozásra és a türelmes
              fejlődésre. Tartalmaink általános, oktató jellegű tájékoztatást nyújtanak.
            </p>
            <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
              Nem ígérünk gyors csodákat. Azt mutatjuk meg, hogyan épül fel az erő és a forma a
              valóságban — lépésről lépésre, megbízható elvek mentén, bárki számára követhető módon.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-border/60 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-px overflow-hidden border border-border/60 bg-border/60 sm:grid-cols-3">
            {[
              { value: "Fegyelem", label: "A rendszeres munka mindennél többet ér." },
              { value: "Tisztaság", label: "Pontos, túlzásoktól mentes információ." },
              { value: "Türelem", label: "A tartós eredmény ideje hetekben mérhető." },
            ].map((item, i) => (
              <Reveal key={item.value} delay={i * 90}>
                <div className="flex h-full flex-col gap-4 bg-card p-8">
                  <span className="font-heading text-2xl font-700 uppercase tracking-tight text-foreground">
                    {item.value}
                  </span>
                  <span className="text-pretty leading-relaxed text-muted-foreground">{item.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border/60 py-16 md:py-24">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 md:grid-cols-12 lg:px-12">
          <Reveal variant="left" className="md:col-span-5">
            <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">Kapcsolat</p>
            <h2 className="mt-4 font-heading text-[clamp(1.8rem,4.5vw,3rem)] font-600 uppercase leading-[0.95] tracking-tight text-balance">
              Írj nekünk
            </h2>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-muted-foreground">
              Kérdésed, javaslatod vagy visszajelzésed van? Töltsd ki az űrlapot, vagy írj közvetlenül a
              lenti e-mail címre. Örömmel olvassuk a gondolataidat.
            </p>
            <a
              href={`mailto:${SITE.email}`}
              className="mt-6 inline-block font-mono text-sm lowercase text-bronze transition-colors hover:text-gold"
            >
              {SITE.email}
            </a>
          </Reveal>
          <Reveal className="md:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </main>
  )
}
