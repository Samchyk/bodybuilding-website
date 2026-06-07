import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Adatvédelmi tájékoztató",
  description:
    "A Hungary Testépítés adatvédelmi tájékoztatója: hogyan kezeljük a látogatók adatait és milyen jogok illetnek meg téged.",
}

export default function AdatvedelemPage() {
  return (
    <LegalPage
      label="Jogi információ"
      title="Adatvédelmi tájékoztató"
      updated="2026. június"
      intro="Ez a tájékoztató bemutatja, hogyan kezeljük a weboldal látogatóinak adatait. A tartalom általános, mintajellegű szöveg, amelyet a tényleges üzemeltetéshez érdemes jogi szakértővel pontosítani."
      blocks={[
        {
          heading: "1. Az adatkezelő",
          paragraphs: [
            `A weboldalt a ${SITE.name} üzemelteti. Adatvédelemmel kapcsolatos kérdéseiddel a ${SITE.email} címen tudsz kapcsolatba lépni velünk.`,
          ],
        },
        {
          heading: "2. Milyen adatokat kezelünk",
          paragraphs: [
            "Törekszünk arra, hogy a lehető legkevesebb személyes adatot kezeljük. A weboldal alapvető működéséhez nem szükséges fiók létrehozása.",
          ],
          list: [
            "Kapcsolatfelvételi űrlap esetén az általad megadott név, e-mail cím és üzenet.",
            "Anonim, összesített látogatottsági információk a weboldal működésének javításához.",
            "A sütik beállításával kapcsolatos választásod, amelyet a böngésződ tárol.",
          ],
        },
        {
          heading: "3. Az adatkezelés célja",
          paragraphs: [
            "Az adatokat kizárólag a megjelölt célokra használjuk: a kapcsolatfelvételre adott válaszhoz, a weboldal működésének és tartalmának fejlesztéséhez.",
            "Adataidat nem adjuk el, és harmadik félnek csak jogszabályi kötelezettség esetén továbbítjuk.",
          ],
        },
        {
          heading: "4. Az adatok tárolásának ideje",
          paragraphs: [
            "A kapcsolatfelvételi üzeneteket csak addig őrizzük meg, ameddig az ügyed elintézéséhez szükséges. Az anonim statisztikai adatokat összesített formában kezeljük.",
          ],
        },
        {
          heading: "5. A te jogaid",
          paragraphs: ["A vonatkozó adatvédelmi szabályozás alapján az alábbi jogok illetnek meg téged:"],
          list: [
            "Tájékoztatás a kezelt adataidról.",
            "Adataid helyesbítésének kérése.",
            "Adataid törlésének kérése, amennyiben annak nincs jogi akadálya.",
            "Az adatkezelés elleni tiltakozás joga.",
          ],
        },
        {
          heading: "6. Kapcsolat",
          paragraphs: [
            `Ha bármilyen kérdésed van az adataid kezelésével kapcsolatban, írj nekünk a ${SITE.email} címre, és igyekszünk mielőbb válaszolni.`,
          ],
        },
      ]}
    />
  )
}
