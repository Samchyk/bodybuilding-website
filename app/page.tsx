import type { Metadata } from "next"
import { HomeHero } from "@/components/home/home-hero"
import { FeatureRow } from "@/components/home/feature-row"
import { PhilosophyBand } from "@/components/home/philosophy-band"
import { SectionIndex } from "@/components/home/section-index"
import { BlogPreview } from "@/components/home/blog-preview"

export const metadata: Metadata = {
  title: "Erő, fegyelem, forma",
  description:
    "Prémium magyar testépítés magazin: edzéselvek, izomfejlesztés, táplálkozás és a magyar testépítés kultúrája — kizárólag oktató jellegű tartalom.",
}

export default function HomePage() {
  return (
    <main>
      <HomeHero />

      <PhilosophyBand />

      <FeatureRow
        index="01"
        label="Edzéselvek"
        title="Az erőedzés alapjai"
        body="Az izomcsoportok fókusza, az edzésstruktúra felépítése és a kezdő, valamint haladó megközelítések. Az erő tudatos, felépített munka eredménye — nem a véletlené."
        href="/edzeselvek"
        image="/training-principles.png"
        alt="Nehéz vaslemezekkel megpakolt rúd egy matt acél állványon, drámai fényben"
      />

      <FeatureRow
        index="02"
        label="Edzéstervek"
        title="Izomfejlesztés és felépítés"
        body="Felső- és alsótest edzés, split rutinok, a regeneráció egyensúlya és a következetesség. A jól szerkesztett terv az, ami a lelkesedést tartós eredménnyé alakítja."
        href="/edzestervek"
        image="/workout-plans.png"
        alt="Izmos sportoló oldalprofilból egy súlyzós evezés közben, drámai peremfényben"
        flip
      />

      <FeatureRow
        index="03"
        label="Történelem"
        title="A magyar testépítés útja"
        body="Egy prémium, vizuális idővonalon mutatjuk be, hogyan vált a vassport kultúrává Magyarországon. A múlt megértése a jelen edzésének is mélységet ad."
        href="/tortenelem"
        image="/history.png"
        alt="Klasszikus acél súlyzók egy fa állványon, nosztalgikus bronz tónusú fényben"
      />

      <FeatureRow
        index="04"
        label="Táplálkozás"
        title="Táplálkozás és regeneráció"
        body="A kiegyensúlyozott táplálkozás alapjai, a fehérje és a regeneráció kapcsolata, a hidratáció és az étkezés ritmusa. Általános, oktató jellegű tájékoztatás."
        href="/taplalkozas"
        image="/nutrition.png"
        alt="Tiszta, teljes értékű élelmiszerek minimalista elrendezésben, sötét palatáblán"
        flip
      />

      <SectionIndex />

      <BlogPreview />
    </main>
  )
}
