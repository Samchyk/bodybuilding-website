import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContentSections } from "@/components/content-sections"
import { MoreTopics } from "@/components/more-topics"

export const metadata: Metadata = {
  title: "Technika",
  description:
    "Forma, testtartás, progresszív túlterhelés és az edzői mentalitás — a technika alapjai oktató jellegű, általános áttekintésben.",
}

export default function TechnikaPage() {
  return (
    <main>
      <PageHero
        index="05"
        label="Technika"
        title="A tiszta forma ereje"
        intro="A nehéz súly önmagában nem épít izmot — a tiszta, kontrollált technika viszi át az ingert oda, ahová szánjuk. Ez az oldal a forma, a testtartás és a progresszió alapelveit járja körül, oktató jelleggel."
        image="/technique.png"
        alt="Krétás kéz, amely erősen markol egy rúdat, drámai oldalfényben"
      />

      <ContentSections
        sections={[
          {
            no: "01",
            title: "A forma az alap",
            paragraphs: [
              "Minden gyakorlat egy mozgásminta, amelyet előbb meg kell tanulni, és csak utána terhelni. A tiszta forma nem a haladók luxusa, hanem a kezdő legfontosabb befektetése a hosszú távú fejlődésbe.",
              "A kontrollált, teljes mozgástartományban végzett ismétlés többet ér, mint a lendületből, féltávon végzett nehéz súly. A minőség mindig megelőzi a mennyiséget.",
            ],
            points: [
              "Tanuld meg a mozgásmintát kis terheléssel, mielőtt nehezítenél.",
              "A teljes mozgástartomány nagyobb ingert ad, mint a féltáv.",
              "A lendület helyett a célzott izom dolgozzon a mozgásban.",
              "A légzés és a törzsfeszítés stabil alapot ad minden emeléshez.",
            ],
          },
          {
            no: "02",
            title: "Progresszív túlterhelés",
            paragraphs: [
              "A fejlődés alaptörvénye, hogy az izomra ható ingert idővel fokozatosan növelni kell. Ez történhet több súllyal, több ismétléssel, jobb technikával vagy nagyobb mozgástartománnyal.",
              "A progresszió nem azt jelenti, hogy minden edzésen rekordot döntünk. A lassú, következetes növekedés hetek és hónapok alatt épít fenntartható eredményt.",
            ],
          },
          {
            no: "03",
            title: "Testtartás és kontroll",
            paragraphs: [
              "A helyes testtartás megóvja az ízületeket és a gerincet, miközben a célzott izomra koncentrálja a terhelést. A stabil törzs minden összetett gyakorlat alapja.",
              "A mozgás tempója is technika: a kontrollált leengedés gyakran nagyobb ingert ad, mint a gyors emelés. A test és a terhelés közötti kapcsolat tudatos.",
            ],
          },
          {
            no: "04",
            title: "Az edzői mentalitás",
            paragraphs: [
              "A haladás nemcsak fizikai, hanem szemléletbeli is. A tudatos edző figyeli a testét, jegyzeteli a fejlődését, és türelemmel kezeli a mélypontokat is.",
              "A fegyelem és az alázat a technika iránt hosszú távon több eredményt hoz, mint a rövid távú, mindenáron való teljesítménykényszer.",
            ],
          },
        ]}
      />

      <MoreTopics currentHref="/technika" />
    </main>
  )
}
