import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContentSections } from "@/components/content-sections"
import { MoreTopics } from "@/components/more-topics"

export const metadata: Metadata = {
  title: "Edzéselvek",
  description:
    "Az erőedzés alapjai, az izomcsoportok fókusza, az edzésstruktúra és a kezdő, valamint haladó megközelítések — oktató jellegű tartalom.",
}

export default function EdzeselvekPage() {
  return (
    <main>
      <PageHero
        index="01"
        label="Edzéselvek"
        title="Az erőedzés alapjai"
        intro="A testépítés nem véletlenek sorozata, hanem felépített, ismételhető munka. Ezen az oldalon az erőedzés alapelveit, az izomcsoportok logikáját és az edzésstruktúra felépítését tekintjük át — kezdő és haladó szemmel egyaránt."
        image="/training-principles.png"
        alt="Nehéz vaslemezekkel megpakolt rúd egy matt acél állványon, drámai fényben"
      />

      <ContentSections
        sections={[
          {
            no: "01",
            title: "Az erő építőkövei",
            paragraphs: [
              "Az erőedzés lényege, hogy az izomra ható ingert tudatosan és fokozatosan növeljük. A test alkalmazkodik a terheléshez, ezért a fejlődés a következetes, jól adagolt munka eredménye.",
              "Az alapot az összetett, több ízületet mozgató gyakorlatok adják, amelyek egyszerre több izomcsoportot terhelnek és a legtöbb hasznot hozzák.",
            ],
            points: [
              "Az inger fokozatos növelése a fejlődés motorja.",
              "A test a terhelés és a regeneráció egyensúlyában épül.",
              "A tiszta forma minden gyakorlat alapfeltétele.",
              "A türelem a hosszú távú eredmény kulcsa.",
            ],
          },
          {
            no: "02",
            title: "Izomcsoportok fókusza",
            paragraphs: [
              "Az emberi test nagyobb és kisebb izomcsoportokra osztható, amelyek eltérő terhelést és regenerációs időt igényelnek. A nagy izmok — láb, hát, mell — adják az alap erőt, a kisebbek pedig a részletet és az arányt.",
              "A kiegyensúlyozott felépítés érdekében a húzó és nyomó mozgások, valamint a felső- és alsótest terhelése arányosan oszlik el.",
            ],
          },
          {
            no: "03",
            title: "Az edzés szerkezete",
            paragraphs: [
              "Egy átgondolt edzés bemelegítéssel indul, az összetett gyakorlatokkal folytatódik, majd az izoláló mozgásokkal zárul. Ez a sorrend lehetővé teszi, hogy a legnagyobb erőfeszítést a kipihent állapot támogassa.",
              "A sorozatok, ismétlések és pihenők aránya a céloktól függ, de a szerkezet logikája végig állandó marad.",
            ],
          },
          {
            no: "04",
            title: "Kezdő és haladó megközelítés",
            paragraphs: [
              "A kezdő szakaszban a teljes testes rutin és a mozgásminták tanulása a cél. A hangsúly a formán és a rendszerességen van, nem a terhelésen.",
              "A haladó edzők nagyobb térfogatot és összetettebb felosztást — split rutinokat — bírnak el, mivel idegrendszerük és izomzatuk már alkalmazkodott a terheléshez.",
            ],
          },
        ]}
      />

      <MoreTopics currentHref="/edzeselvek" />
    </main>
  )
}
