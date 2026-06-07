import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { SITE } from "@/lib/site"

export const metadata: Metadata = {
  title: "Cookie szabályzat",
  description:
    "A Hungary Testépítés süti (cookie) szabályzata: milyen sütiket használunk, mire valók, és hogyan kezelheted a beállításaidat.",
}

export default function CookieSzabalyzatPage() {
  return (
    <LegalPage
      label="Jogi információ"
      title="Cookie szabályzat"
      updated="2026. június"
      intro="Ez a szabályzat bemutatja, milyen sütiket (cookie-kat) használ a weboldal, és hogyan kezelheted a velük kapcsolatos beállításaidat. A tartalom általános, mintajellegű tájékoztatás."
      blocks={[
        {
          heading: "1. Mi az a süti",
          paragraphs: [
            "A süti egy kis méretű szövegfájl, amelyet a böngésződ tárol a látogatásod során. Segítségével a weboldal felismeri a beállításaidat, és kényelmesebbé teszi a használatot.",
          ],
        },
        {
          heading: "2. Milyen sütiket használunk",
          paragraphs: ["A sütiket céljuk szerint a következő csoportokba soroljuk:"],
          list: [
            "Működéshez szükséges sütik: a weboldal alapvető funkcióihoz nélkülözhetetlenek.",
            "Beállításokat tároló sütik: megjegyzik a választásaidat, például a süti-hozzájárulásodat.",
            "Statisztikai sütik: anonim módon segítenek megérteni a weboldal használatát.",
          ],
        },
        {
          heading: "3. A hozzájárulásod",
          paragraphs: [
            "A weboldal első látogatásakor egy tájékoztató sávban kérjük a hozzájárulásodat. A nem feltétlenül szükséges sütiket csak az engedélyed alapján alkalmazzuk.",
            "A választásodat a böngésződ tárolja, így a következő látogatásodkor nem kérdezünk rá újra.",
          ],
        },
        {
          heading: "4. A sütik kezelése",
          paragraphs: [
            "A böngésződ beállításaiban bármikor megtekintheted, módosíthatod vagy törölheted a tárolt sütiket. A működéshez szükséges sütik letiltása befolyásolhatja a weboldal használhatóságát.",
          ],
        },
        {
          heading: "5. Kapcsolat",
          paragraphs: [
            `Ha kérdésed van a sütik használatával kapcsolatban, fordulj hozzánk bizalommal a ${SITE.email} címen.`,
          ],
        },
      ]}
    />
  )
}
