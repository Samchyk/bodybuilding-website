import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContentSections } from "@/components/content-sections"
import { MoreTopics } from "@/components/more-topics"

export const metadata: Metadata = {
  title: "Kezdő útmutató",
  description:
    "Az első edzésrutin, az önbizalom építése és a gyakori hibák elkerülése — oktató jellegű, általános útmutató a testépítés kezdőinek.",
}

export default function KezdoUtmutatoPage() {
  return (
    <main>
      <PageHero
        index="08"
        label="Kezdő útmutató"
        title="Az első lépés a vashoz"
        intro="A kezdet mindig a legnehezebb és egyben a legfontosabb. Ez az útmutató az első edzésrutin, az önbizalom és a gyakori hibák témáját járja körül, hogy magabiztosan indulhass el — általános, oktató jelleggel."
        image="/beginner.png"
        alt="Magányos sportoló edzésre készül egy hangulatos, sötét teremben"
      />

      <ContentSections
        sections={[
          {
            no: "01",
            title: "Az első rutin",
            paragraphs: [
              "Kezdőként a legjobb választás a teljes testes edzés, amely heti néhány alkalommal a fő mozgásmintákat gyakoroltatja. A cél nem a kimerítő terhelés, hanem a mozgás megtanulása.",
              "Az első hetekben a rendszeresség és a forma a legfontosabb. A test és az idegrendszer fokozatosan alkalmazkodik, és ez teremti meg a későbbi fejlődés alapját.",
            ],
            points: [
              "Indulj teljes testes rutinnal, heti két-három alkalommal.",
              "A forma és a rendszeresség fontosabb, mint a súly nagysága.",
              "Adj időt a testednek az alkalmazkodásra, ne siettesd a haladást.",
              "Vezess egyszerű naplót az edzéseidről a fejlődés követéséhez.",
            ],
          },
          {
            no: "02",
            title: "Az önbizalom építése",
            paragraphs: [
              "A teremben érzett bizonytalanság teljesen természetes, és mindenki átélte a kezdetekkor. Az önbizalom a megszerzett tudásból és a kis, ismétlődő sikerekből épül fel.",
              "Koncentrálj a saját fejlődésedre, ne másokhoz hasonlítsd magad. Mindenki más pontról indul, és a saját utad a legfontosabb mérce.",
            ],
          },
          {
            no: "03",
            title: "Gyakori hibák",
            paragraphs: [
              "A leggyakoribb hiba a túl gyors haladás: túl sok súly, túl sok edzés, túl kevés pihenés. Ez gyakran sérüléshez vagy kiégéshez vezet, mielőtt az eredmény megjelenne.",
              "A másik tipikus csapda a türelmetlenség. A látható változás hetek és hónapok kérdése, ezért a következetesség mindig többet ér, mint a rohanás.",
            ],
          },
          {
            no: "04",
            title: "A hosszú táv szemlélete",
            paragraphs: [
              "A testépítés nem néhány hetes projekt, hanem életmód. A fenntartható szokások — rendszeres edzés, tudatos táplálkozás, elegendő pihenés — hosszú távon hozzák meg a gyümölcsüket.",
              "Élvezd a folyamatot, ne csak a célt. A vassporttal töltött idő önmagában is fegyelmet, kitartást és magabiztosságot épít.",
            ],
          },
        ]}
      />

      <MoreTopics currentHref="/kezdo-utmutato" />
    </main>
  )
}
