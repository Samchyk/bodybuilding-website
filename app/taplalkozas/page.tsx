import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContentSections } from "@/components/content-sections"
import { MoreTopics } from "@/components/more-topics"

export const metadata: Metadata = {
  title: "Táplálkozás",
  description:
    "A testépítés táplálkozási alapjai: kalóriaegyenleg, makrotápanyagok, fehérjeszükséglet, hidratáció és az étkezés ritmusa — oktató jellegű, általános áttekintés.",
}

export default function TaplalkozasPage() {
  return (
    <main>
      <PageHero
        index="04"
        label="Táplálkozás"
        title="Az izom a konyhában épül"
        intro="Az edzés adja az ingert, de a növekedés nyersanyaga a tányérodon van. A táplálkozás nem múló diéta, hanem a regeneráció és a teljesítmény tudatos alapja — az alábbi áttekintés általános, oktató jellegű."
        image="/nutrition.png"
        alt="Tiszta, teljes értékű ételek sötét háttéren, drámai oldalfényben"
      />

      <ContentSections
        sections={[
          {
            no: "01",
            title: "A kalóriaegyenleg",
            paragraphs: [
              "A testtömeg hosszú távú irányát a bevitt és az elhasznált energia különbsége dönti el. Többletben a test hajlandó új szövetet építeni, deficitben zsírt bont — ez minden étrend kiindulópontja.",
              "A testépítésben két fő szakasz váltja egymást: a tömegelés enyhe kalóriatöbblettel és a szálkásítás mérsékelt deficittel. A türelmes, lassú haladás minden esetben felülmúlja az agresszív megközelítést.",
            ],
            points: [
              "Az ésszerű tömegelő többlet kíméli a felesleges zsírlerakódást.",
              "A fenntartható deficit megőrzi az izomtömeget szálkásításkor.",
              "A reális heti változás mindkét irányban fél kilogramm körül mozog.",
              "Nincs olyan kiegészítő, amely felülírná a kalóriaegyenleg törvényét.",
            ],
          },
          {
            no: "02",
            title: "Makrotápanyagok",
            paragraphs: [
              "A fehérje az izomépítés építőköve, ezért a testépítők számára kiemelt jelentőségű. Oszd el több étkezésre, és minden főétkezésnél legyen teljes értékű forrás a tányéron.",
              "A szénhidrát a kemény edzések üzemanyaga és feltölti az izmok glikogénkészletét, a zsír pedig nélkülözhetetlen a hormontermeléshez. Mindhárom makrotápanyagnak megvan a maga szerepe.",
            ],
          },
          {
            no: "03",
            title: "Hidratáció és ritmus",
            paragraphs: [
              "A megfelelő folyadékbevitel támogatja a teljesítményt, a regenerációt és az emésztést. A víz a legtöbbször alábecsült, mégis az egyik legfontosabb tényező.",
              "Az étkezési időzítés finomhangolás: sokkal többet számít, hogy nap mint nap eltalálod-e az össz-kalóriát és a fehérjecélt, mint hogy pontosan hány órakor eszel.",
            ],
          },
          {
            no: "04",
            title: "Következetesség",
            paragraphs: [
              "A táplálkozás hetek és hónapok alatt fizet ki, nem egyetlen tökéletes nap alatt. Építs fel néhány megbízható, általad kedvelt étkezést, amelyeket fáradtan is el tudsz készíteni.",
              "A fenntartható rendszer, amelyet évekig követsz, mindig legyőzi a tökéletes étrendet, amelyet két hét után feladsz. A rugalmasság a hosszú távú siker feltétele.",
            ],
          },
        ]}
      />

      <MoreTopics currentHref="/taplalkozas" />
    </main>
  )
}
