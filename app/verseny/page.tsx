import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContentSections } from "@/components/content-sections"
import { MoreTopics } from "@/components/more-topics"

export const metadata: Metadata = {
  title: "Verseny",
  description:
    "Fizikai kategóriák, a pózolás alapjai és a felkészülés elvei — oktató jellegű, általános áttekintés a testépítő versenyek világáról.",
}

export default function VersenyPage() {
  return (
    <main>
      <PageHero
        index="06"
        label="Verseny"
        title="A színpad fegyelme"
        intro="A versenyszínpad a hónapok csendes munkájának ünnepe. Ez az oldal a fizikai kategóriák, a pózolás és a felkészülés alapjait mutatja be — általános, oktató jelleggel, nem személyre szabott tanácsként."
        image="/competition.png"
        alt="Testépítő sziluettje sötét színpadon, drámai reflektorfényben"
      />

      <ContentSections
        sections={[
          {
            no: "01",
            title: "Fizikai kategóriák",
            paragraphs: [
              "A testépítő versenyek több kategóriára oszlanak, amelyek eltérő testfelépítést és esztétikai elvárást képviselnek — a sportosabb, arányos megjelenéstől a maximális izomtömegig.",
              "Minden kategóriának megvan a maga logikája és bírálati szempontrendszere. A megfelelő kategória kiválasztása a versenyző adottságaihoz és céljaihoz igazodik.",
            ],
            points: [
              "A kategóriák eltérő izomtömeget és esztétikát várnak el.",
              "A bírálat az arányt, a szimmetriát és a színpadi megjelenést nézi.",
              "A megfelelő kategória a versenyző adottságaihoz illeszkedik.",
              "A felkészülés iránya mindig a választott kategóriához igazodik.",
            ],
          },
          {
            no: "02",
            title: "A pózolás művészete",
            paragraphs: [
              "A pózolás önálló készség, amely a felépített fizikumot a legjobb formájában mutatja meg. A kötelező pózok megtanulása és gyakorlása a felkészülés szerves része.",
              "A magabiztos, gyakorolt színpadi megjelenés gyakran ugyanolyan fontos, mint maga a fizikum. A pózolás a kontroll, a ritmus és az önbizalom kifejezése.",
            ],
          },
          {
            no: "03",
            title: "A felkészülés elvei",
            paragraphs: [
              "A versenyfelkészülés hosszú, tudatos folyamat, amely az edzés, a táplálkozás és a regeneráció pontos összehangolását igényli. A türelem és a következetesség itt a legfontosabb.",
              "A felkészülés általános elvei mindenkire érvényesek, de a konkrét megvalósítás mindig egyéni. Komoly verseny előtt érdemes tapasztalt szakember támogatását kérni.",
            ],
          },
          {
            no: "04",
            title: "A színpadon túl",
            paragraphs: [
              "A verseny nem a cél, hanem egy mérföldkő a hosszú úton. A színpadi élmény motivál, fegyelmez és visszajelzést ad, de az igazi érték a folyamatos fejlődésben rejlik.",
              "A versenyzés tapasztalata erősíti az önismeretet és a kitartást — olyan tulajdonságokat, amelyek a színpadon kívül is értéket adnak.",
            ],
          },
        ]}
      />

      <MoreTopics currentHref="/verseny" />
    </main>
  )
}
