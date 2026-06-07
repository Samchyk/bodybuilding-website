import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContentSections } from "@/components/content-sections"
import { MoreTopics } from "@/components/more-topics"

export const metadata: Metadata = {
  title: "Érdekességek",
  description:
    "Izomtudomány, regenerációs kuriózumok és teljesítménypszichológia — érdekes, oktató jellegű tények a testépítés világából.",
}

export default function ErdekessegekPage() {
  return (
    <main>
      <PageHero
        index="07"
        label="Érdekességek"
        title="A test rejtett logikája"
        intro="A testépítés mögött lenyűgöző biológia és pszichológia húzódik. Ezen az oldalon az izomtudomány, a regeneráció és a mentális teljesítmény néhány érdekes, oktató jellegű részletét gyűjtöttük össze."
        image="/facts.png"
        alt="Izomrost-textúra makró közelképe, drámai súrolófényben"
      />

      <ContentSections
        sections={[
          {
            no: "01",
            title: "Az izom tudománya",
            paragraphs: [
              "Az izom nem edzés közben nő, hanem utána, a regeneráció során. A terhelés mikroszintű ingert ad, a tényleges építkezés pedig a pihenés és a táplálkozás idején zajlik.",
              "Az emberi test eltérő típusú izomrostokkal rendelkezik, amelyek más-más terhelésre reagálnak. A változatos edzés ezért segíti a teljesebb fejlődést.",
            ],
            points: [
              "Az izom a regeneráció során épül, nem edzés közben.",
              "A különböző izomrostok eltérő ingerekre reagálnak.",
              "Az alvás az egyik legerősebb természetes regenerációs eszköz.",
              "A test alkalmazkodik a terheléshez, ezért a változatosság hasznos.",
            ],
          },
          {
            no: "02",
            title: "A regeneráció kuriózumai",
            paragraphs: [
              "A pihenőnapok nem kiesett idők, hanem a fejlődés aktív részei. A túledzés gyakran több kárt okoz, mint a kihagyott edzés, mert a test nem kap időt az építkezésre.",
              "A regeneráció minőségét az alvás, a táplálkozás és a stresszkezelés együttesen határozza meg. Ezek elhanyagolása a legjobb edzéstervet is kiüresíti.",
            ],
          },
          {
            no: "03",
            title: "A teljesítmény pszichológiája",
            paragraphs: [
              "A fejlődés legnagyobb akadálya gyakran nem fizikai, hanem mentális. A következetesség, a türelem és a mélypontok kezelése legalább annyit számít, mint maga az edzés.",
              "A célok lebontása kisebb, elérhető lépésekre fenntartja a motivációt. Az apró, rendszeres sikerek építik fel a hosszú távú elköteleződést.",
            ],
          },
          {
            no: "04",
            title: "Apró, mégis fontos tények",
            paragraphs: [
              "A hidratáltság szintje érezhetően befolyásolja az erőt és a koncentrációt. Már enyhe folyadékhiány is csökkentheti a teljesítményt.",
              "A rendszeres erőedzés nemcsak az izmokra, hanem a csontsűrűségre, a testtartásra és a mindennapi közérzetre is jótékony hatással van.",
            ],
          },
        ]}
      />

      <MoreTopics currentHref="/erdekessegek" />
    </main>
  )
}
