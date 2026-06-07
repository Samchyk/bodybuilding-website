import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { Timeline } from "@/components/timeline"
import { MoreTopics } from "@/components/more-topics"
import { Reveal } from "@/components/reveal"

export const metadata: Metadata = {
  title: "A testépítés története Magyarországon",
  description:
    "A magyar testépítés kultúrájának útja egy prémium, vizuális idővonalon — oktató jellegű, általános áttekintés.",
}

export default function TortenelemPage() {
  return (
    <main>
      <PageHero
        index="03"
        label="Történelem"
        title="A magyar testépítés útja"
        intro="A vassport Magyarországon a tornatermek csendes fegyelméből nőtt kultúrává. A múlt megértése a jelen edzésének is mélységet ad — az alábbi idővonal általános, oktató jellegű áttekintést nyújt."
        image="/history.png"
        alt="Klasszikus acél súlyzók egy fa állványon, nosztalgikus bronz tónusú fényben"
      />

      <section className="border-t border-border/60 pt-16">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="font-heading text-xs uppercase tracking-[0.32em] text-bronze">Idővonal</p>
            <h2 className="mt-4 max-w-2xl font-heading text-[clamp(2rem,5vw,3.6rem)] font-600 uppercase leading-[0.92] tracking-tight text-balance">
              Az erő kultúrájának korszakai
            </h2>
          </Reveal>
        </div>

        <Timeline
          entries={[
            {
              era: "A kezdetek",
              title: "A tornatermek csendje",
              text: "A vassport gyökerei a klasszikus tornatermek és az erőemelés hagyományaihoz nyúlnak vissza. A hangsúly az alapvető erőn és a test fegyelmezett használatán volt, egyszerű eszközökkel és komoly elhivatottsággal.",
            },
            {
              era: "Az alapok kora",
              title: "A rendszeres edzés terjedése",
              text: "Az edzéselvek fokozatosan letisztultak, és egyre többen kezdtek tudatosan, felépített tervek mentén dolgozni. A közösségek megerősödtek, a tudás pedig nemzedékről nemzedékre adódott tovább.",
            },
            {
              era: "A formálódás kora",
              title: "Az esztétika megjelenése",
              text: "A puszta erő mellett megjelent az arányos, esztétikus felépítés igénye. A testépítés önálló kultúrává vált, amely a fegyelmet, a kitartást és a forma tudatos alakítását ünnepelte.",
            },
            {
              era: "A modern korszak",
              title: "A tudatos megközelítés",
              text: "Mára a testépítés a tudatos edzés, a kiegyensúlyozott táplálkozás és a regeneráció együttese. A közösség nyitott a tudás megosztására, és a hosszú távú, fenntartható fejlődést helyezi előtérbe.",
            },
            {
              era: "A jelen",
              title: "Az örökség folytatása",
              text: "A magyar testépítés ma is a fegyelem és a forma kultúrája. Az új generáció a múlt tapasztalataira építve folytatja az utat, ahol az erő mindig a következetes munka eredménye.",
            },
          ]}
        />
      </section>

      <MoreTopics currentHref="/tortenelem" />
    </main>
  )
}
