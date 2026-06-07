import type { Metadata } from "next"
import { PageHero } from "@/components/page-hero"
import { ContentSections } from "@/components/content-sections"
import { MoreTopics } from "@/components/more-topics"

export const metadata: Metadata = {
  title: "Edzéstervek",
  description:
    "Felső- és alsótest edzés, split rutinok, a regeneráció egyensúlya és a következetesség — oktató jellegű útmutató az izomfejlesztéshez.",
}

export default function EdzestervekPage() {
  return (
    <main>
      <PageHero
        index="02"
        label="Edzéstervek"
        title="Izomfejlesztés és felépítés"
        intro="A jól szerkesztett terv az, ami a lelkesedést tartós eredménnyé alakítja. Itt a felső- és alsótest edzésének logikáját, a split rutinokat és a regeneráció egyensúlyát tekintjük át."
        image="/workout-plans.png"
        alt="Izmos sportoló oldalprofilból egy súlyzós evezés közben, drámai peremfényben"
      />

      <ContentSections
        sections={[
          {
            no: "01",
            title: "Felsőtest edzés",
            paragraphs: [
              "A felsőtest fejlesztésében a húzó és nyomó mozgások egyensúlya segíti a kiegyensúlyozott felépítést. A hát és a mell arányos terhelése a testtartást is támogatja.",
              "A vállak és a karok jellemzően a nagy izomcsoportok után kapnak célzott figyelmet, hogy a fő gyakorlatokhoz friss erő álljon rendelkezésre.",
            ],
            points: [
              "Húzás és nyomás kiegyensúlyozott aránya.",
              "A hátizmok a testtartás alapját adják.",
              "A kar és váll célzott, kiegészítő terhelése.",
              "A térfogat a regenerációhoz igazítva.",
            ],
          },
          {
            no: "02",
            title: "Alsótest edzés",
            paragraphs: [
              "Az alsótest a test legnagyobb izomcsoportjait foglalja magában, ezért edzése komoly ingert ad az egész szervezetnek. A guggolás és a húzó mozgások az alap pillérei.",
              "A stabil boka, térd és csípő pontos mozgáspályát biztosít, és csökkenti az aránytalan felépítés kockázatát.",
            ],
          },
          {
            no: "03",
            title: "Split rutinok",
            paragraphs: [
              "A split rutin külön napokra bontja az izomcsoportokat, így célzottabb terhelést és több regenerációs időt ad. A felosztás módja az edzésgyakoriságtól és a céloktól függ.",
              "A felosztás akkor működik jól, ha a heti összterhelés és a pihenés egyensúlyban marad.",
            ],
          },
          {
            no: "04",
            title: "Regeneráció és következetesség",
            paragraphs: [
              "A fejlődés a pihenés alatt valósul meg, ezért a regeneráció a terv egyenrangú része. A túl sűrű terhelés hosszú távon visszaveti a haladást.",
              "A következetesség minden tervnél fontosabb: a rendszeres, mérsékelt erőfeszítés idővel többet ad, mint a ritka, kimerítő edzések.",
            ],
          },
        ]}
      />

      <MoreTopics currentHref="/edzestervek" />
    </main>
  )
}
